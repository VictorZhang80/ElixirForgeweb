(function () {
  'use strict';

  var existingConfig = window.ELIXIR_FORGE_CONFIG || {};
  window.ELIXIR_FORGE_CONFIG = {
    leadEndpoint: existingConfig.leadEndpoint || null
  };

  var VALID_SERVICES = [
    'general',
    'ai-assistant',
    'automation-workflow',
    'ai-marketing',
    'application-renovation',
    'security-enhancement',
    'ai-strategy',
    'knowledge-data',
    'training-support'
  ];

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var companyInput = document.getElementById('contact-company');
    var serviceSelect = document.getElementById('contact-service');
    var messageInput = document.getElementById('contact-message');
    var statusBox = document.getElementById('contact-status');
    var submitBtn = form.querySelector('button[type="submit"]');

    // Preselect service from ?service=<slug> when valid
    if (serviceSelect && window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var requested = params.get('service');
      if (requested && VALID_SERVICES.indexOf(requested) !== -1) {
        serviceSelect.value = requested;
      }
    }

    function setFieldError(control, errorId, message) {
      var errorEl = document.getElementById(errorId);
      if (message) {
        control.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.hidden = false;
        }
      } else {
        control.removeAttribute('aria-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.hidden = true;
        }
      }
    }

    function clearStatus() {
      if (!statusBox) return;
      statusBox.hidden = true;
      statusBox.textContent = '';
    }

    function buildMailtoHref(payload) {
      var subject = '[Elixir Forge] Consultation enquiry — ' + payload.serviceLabel;
      var lines = [
        'Name: ' + payload.name,
        'Email: ' + payload.email
      ];
      if (payload.company) {
        lines.push('Company: ' + payload.company);
      }
      lines.push('Service of interest: ' + payload.serviceLabel);
      lines.push('');
      lines.push(payload.message);

      return (
        'mailto:info@ausai.ltd?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(lines.join('\n'))
      );
    }

    function renderStatus(messageText, mailtoHref) {
      if (!statusBox) return;
      statusBox.textContent = '';

      var messagePara = document.createElement('p');
      messagePara.textContent = messageText;
      statusBox.appendChild(messagePara);

      if (mailtoHref) {
        var actionWrap = document.createElement('div');
        actionWrap.className = 'contact-status-actions';

        var link = document.createElement('a');
        link.href = mailtoHref;
        link.className = 'text-link';
        link.textContent = 'Open prefilled email to info@ausai.ltd ';

        var arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '\u2192';
        link.appendChild(arrow);

        actionWrap.appendChild(link);
        statusBox.appendChild(actionWrap);
      }

      statusBox.hidden = false;
    }

    function validateField(control) {
      if (control === nameInput) {
        if (!nameInput.value.trim()) {
          setFieldError(nameInput, 'error-contact-name', 'Please enter your name.');
          return false;
        }
        setFieldError(nameInput, 'error-contact-name', '');
        return true;
      }

      if (control === emailInput) {
        var emailVal = emailInput.value.trim();
        if (!emailVal) {
          setFieldError(emailInput, 'error-contact-email', 'Please enter your email address.');
          return false;
        }
        if (!EMAIL_RE.test(emailVal)) {
          setFieldError(emailInput, 'error-contact-email', 'Please enter a valid email address.');
          return false;
        }
        setFieldError(emailInput, 'error-contact-email', '');
        return true;
      }

      if (control === serviceSelect) {
        if (!serviceSelect.value) {
          setFieldError(serviceSelect, 'error-contact-service', 'Please select a service of interest.');
          return false;
        }
        setFieldError(serviceSelect, 'error-contact-service', '');
        return true;
      }

      if (control === messageInput) {
        if (!messageInput.value.trim()) {
          setFieldError(messageInput, 'error-contact-message', 'Please briefly describe what you would like help with.');
          return false;
        }
        setFieldError(messageInput, 'error-contact-message', '');
        return true;
      }

      return true;
    }

    [nameInput, emailInput, serviceSelect, messageInput].forEach(function (control) {
      if (!control) return;
      var eventName = control === serviceSelect ? 'change' : 'input';
      control.addEventListener(eventName, function () {
        if (control.getAttribute('aria-invalid') === 'true') {
          validateField(control);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearStatus();

      var checks = [
        { control: nameInput, valid: validateField(nameInput) },
        { control: emailInput, valid: validateField(emailInput) },
        { control: serviceSelect, valid: validateField(serviceSelect) },
        { control: messageInput, valid: validateField(messageInput) }
      ];

      var firstInvalid = null;
      for (var i = 0; i < checks.length; i += 1) {
        if (!checks[i].valid && !firstInvalid) {
          firstInvalid = checks[i].control;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
      var payload = {
        timestamp: new Date().toISOString(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        company: companyInput ? companyInput.value.trim() : '',
        service: serviceSelect.value,
        serviceLabel: selectedOption ? selectedOption.text : serviceSelect.value,
        message: messageInput.value.trim(),
        page: window.location.pathname
      };

      var mailtoHref = buildMailtoHref(payload);
      var endpoint = window.ELIXIR_FORGE_CONFIG && window.ELIXIR_FORGE_CONFIG.leadEndpoint;

      if (!endpoint) {
        renderStatus(
          'Preview mode: online form submission is not connected yet. Your details above have been kept intact — send them directly to info@ausai.ltd using the link below.',
          mailtoHref
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: payload.timestamp,
          name: payload.name,
          email: payload.email,
          company: payload.company,
          service: payload.service,
          message: payload.message,
          page: payload.page
        })
      })
        .then(function (resp) {
          if (!resp.ok) {
            throw new Error('Request failed');
          }
          form.reset();
          renderStatus(
            'Thank you. Your consultation request has been sent to our Adelaide team.',
            null
          );
        })
        .catch(function () {
          renderStatus(
            'We could not reach the submission service. Your details above have been kept intact — please send them directly to info@ausai.ltd using the link below.',
            mailtoHref
          );
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
          }
        });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }
})();
