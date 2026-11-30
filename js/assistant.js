(function () {
  'use strict';

  var existingConfig = window.ELIXIR_FORGE_CONFIG || {};
  window.ELIXIR_FORGE_CONFIG = {
    leadEndpoint: existingConfig.leadEndpoint || null
  };

  var GREETING = "Hi, welcome to Elixir Forge! Please leave your contact details and we'll get in touch with you soon.";
  var FIRST_REPLY = "Thank you! We'll be in touch.";
  var LATER_REPLY = "Please browse the website for the information you need — we'll assist you through the contact details you left as soon as we can!";
  var PREVIEW_NOTICE = "Preview mode: online submission is not connected yet. You can also email info@ausai.ltd directly.";

  var hasSubmittedContact = false;
  var hasInitialisedMessages = false;

  function createSvgCloseIcon() {
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 18 18');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.75');
    path.setAttribute('stroke-linecap', 'round');

    svg.appendChild(path);
    return svg;
  }

  function buildWidget() {
    var root = document.createElement('div');
    root.className = 'ef-assistant-root';

    var panel = document.createElement('section');
    panel.className = 'ef-assistant-panel';
    panel.id = 'ef-assistant-panel';
    panel.setAttribute('aria-label', 'Elixir Forge Assistant');
    panel.hidden = true;

    var header = document.createElement('div');
    header.className = 'ef-assistant-header';

    var identity = document.createElement('div');
    identity.className = 'ef-assistant-identity';

    var headerAvatar = document.createElement('img');
    headerAvatar.className = 'ef-assistant-avatar-sm';
    headerAvatar.src = 'assets/assistant-avatar.webp';
    headerAvatar.alt = '';
    headerAvatar.width = 32;
    headerAvatar.height = 32;

    var title = document.createElement('h2');
    title.className = 'ef-assistant-title';
    title.textContent = 'Elixir Forge Assistant';

    identity.appendChild(headerAvatar);
    identity.appendChild(title);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ef-assistant-close';
    closeBtn.setAttribute('aria-label', 'Close Elixir Forge Assistant');
    closeBtn.appendChild(createSvgCloseIcon());

    header.appendChild(identity);
    header.appendChild(closeBtn);

    var messages = document.createElement('div');
    messages.className = 'ef-assistant-messages';
    messages.setAttribute('aria-live', 'polite');

    var form = document.createElement('form');
    form.className = 'ef-assistant-form';

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'ef-assistant-input';
    input.placeholder = 'Your name, email or phone';
    input.setAttribute('aria-label', 'Enter your contact details or message');
    input.autocomplete = 'off';

    var sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'ef-assistant-send';
    sendBtn.textContent = 'Send';

    form.appendChild(input);
    form.appendChild(sendBtn);

    panel.appendChild(header);
    panel.appendChild(messages);
    panel.appendChild(form);

    var launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.className = 'ef-assistant-launcher';
    launcher.setAttribute('aria-label', 'Open Elixir Forge Assistant');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'ef-assistant-panel');

    var launcherAvatar = document.createElement('img');
    launcherAvatar.src = 'assets/assistant-avatar.webp';
    launcherAvatar.alt = 'Elixir Forge Assistant';
    launcherAvatar.width = 56;
    launcherAvatar.height = 56;

    launcher.appendChild(launcherAvatar);

    root.appendChild(panel);
    root.appendChild(launcher);
    document.body.appendChild(root);

    function appendMessage(text, variant) {
      var bubble = document.createElement('div');
      bubble.className = 'ef-assistant-msg ef-assistant-msg--' + variant;
      bubble.textContent = text;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
    }

    function appendNotice(text) {
      var notice = document.createElement('p');
      notice.className = 'ef-assistant-notice';
      notice.textContent = text;
      messages.appendChild(notice);
      messages.scrollTop = messages.scrollHeight;
    }

    function openPanel() {
      if (!hasInitialisedMessages) {
        appendMessage(GREETING, 'bot');
        hasInitialisedMessages = true;
      }
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', 'Close Elixir Forge Assistant');
      input.focus();
    }

    function closePanel(restoreFocus) {
      panel.hidden = true;
      launcher.setAttribute('aria-expanded', 'false');
      launcher.setAttribute('aria-label', 'Open Elixir Forge Assistant');
      if (restoreFocus) {
        launcher.focus();
      }
    }

    function sendLead(contactText) {
      var endpoint = window.ELIXIR_FORGE_CONFIG && window.ELIXIR_FORGE_CONFIG.leadEndpoint;
      if (!endpoint) {
        return false;
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          contact: contactText,
          page: window.location.pathname
        })
      }).catch(function () {
        appendNotice('Could not reach the submission service. Please email info@ausai.ltd directly.');
      });

      return true;
    }

    launcher.addEventListener('click', function () {
      if (panel.hidden) {
        openPanel();
      } else {
        closePanel(false);
      }
    });

    closeBtn.addEventListener('click', function () {
      closePanel(true);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        closePanel(true);
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var text = input.value.trim();
      if (!text) {
        input.focus();
        return;
      }

      appendMessage(text, 'user');
      input.value = '';

      if (!hasSubmittedContact) {
        hasSubmittedContact = true;
        var hasEndpoint = sendLead(text);
        appendMessage(FIRST_REPLY, 'bot');
        if (!hasEndpoint) {
          appendNotice(PREVIEW_NOTICE);
        }
      } else {
        appendMessage(LATER_REPLY, 'bot');
      }

      input.focus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildWidget);
  } else {
    buildWidget();
  }
})();
