// Shared site interactions and form enhancements.
(function () {
  // Internal CTAs carry the preselect/source in the fragment
  // (/contact#service=fencing) rather than the query: a fragment is never
  // sent to the server and crawlers treat it as the same URL, so the
  // clean page stays the only indexable/copyable address and its
  // canonical (which has no query) points at itself. Values already
  // shared with a query string (?service= / ?src= from flyers, QR codes
  // and old links) still work — the query wins when both are present.
  function pageParams() {
    var params = new URLSearchParams(window.location.search);
    var hash = window.location.hash.replace(/^#\??/, '');
    if (hash) {
      new URLSearchParams(hash).forEach(function (value, key) {
        if (!params.has(key)) params.set(key, value);
      });
    }
    return params;
  }

  function initializeContactForm() {
    var form = document.querySelector('form[action*="formspree.io"]');
    var service = document.getElementById('service');
    if (!form || !service) return;

    var params = pageParams();

    // Record where the lead came from: ?src=nextdoor, ?utm_source=gbp, etc.
    var sourceField = document.getElementById('source');
    if (sourceField) {
      var src = params.get('src') || params.get('utm_source') || '';
      var campaign = params.get('utm_campaign') || params.get('utm_medium') || '';
      var page = window.location.pathname.replace(/^\//, '') || 'index.html';
      var label = [src, campaign].filter(Boolean).join(' / ');
      sourceField.value = label ? label + ' -> ' + page : 'direct -> ' + page;
    }

    var requestedService = params.get('service');
    var serviceAliases = {
      hardscape: 'hardscaping',
      lawn: 'lawn-care',
      maintenance: 'lawn-care'
    };
    requestedService = serviceAliases[requestedService] || requestedService;
    if (requestedService && Array.prototype.some.call(service.options, function (option) {
      return option.value === requestedService;
    })) {
      service.value = requestedService;
    }

    var errorBox = document.getElementById('form-error');
    var successBox = document.getElementById('form-success');
    var submitButton = form.querySelector('button[type="submit"]');
    var validationFields = Array.prototype.slice.call(form.querySelectorAll('input:not([type="hidden"]), select, textarea'));
    var emailField = document.getElementById('email');
    var phoneField = document.getElementById('phone');

    function showError(message) {
      if (!errorBox) return;
      errorBox.textContent = message;
      errorBox.hidden = false;
    }

    function clearError() {
      if (errorBox) errorBox.hidden = true;
    }

    function contactMethodError() {
      var hasEmail = emailField && emailField.value.trim();
      var hasPhone = phoneField && phoneField.value.trim();
      if (hasEmail || hasPhone) return '';
      return 'Please provide at least one way we can reach you (email or phone).';
    }

    function validateContactFields() {
      var msg = contactMethodError();
      if (emailField) emailField.setCustomValidity(msg);
      if (phoneField) phoneField.setCustomValidity(msg);
      return !msg;
    }

    validationFields.forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field === emailField || field === phoneField) validateContactFields();
        field.setAttribute('aria-invalid', field.validity.valid ? 'false' : 'true');
      });
      field.addEventListener('input', function () {
        if (field === emailField || field === phoneField) validateContactFields();
        if (field.validity.valid) field.setAttribute('aria-invalid', 'false');
        if (validationFields.every(function (item) { return item.validity.valid; })) clearError();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();
      validateContactFields();
      validationFields.forEach(function (field) {
        field.setAttribute('aria-invalid', field.validity.valid ? 'false' : 'true');
      });

      if (!form.checkValidity()) {
        var contactMsg = contactMethodError();
        var firstInvalid = validationFields.find(function (field) { return !field.validity.valid; });
        showError(contactMsg || 'Please check the highlighted fields before sending your request.');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
      }

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (!response.ok) throw new Error('Submission failed');
        form.reset();
        validationFields.forEach(function (field) { field.setAttribute('aria-invalid', 'false'); });
        if (successBox) {
          successBox.hidden = false;
          successBox.focus();
        }
        if (submitButton) submitButton.textContent = 'Request sent';
        // Inline box stays as the fallback; then land on the thank-you page like the quote sheet does.
        window.location.href = '/thank-you';
      }).catch(function () {
        showError('We couldn’t send your request right now. Please try again or call (720) 893-0394.');
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Send request';
        }
      });
    });
  }

  function requestedService() {
    var params = pageParams();
    var aliases = { hardscape: 'hardscaping', lawn: 'lawn-care', maintenance: 'lawn-care' };
    var value = aliases[params.get('service')] || params.get('service') || '';
    return value;
  }

  function serviceFromPage() {
    // Pages can declare their service; falls back to the URL param.
    var declared = document.body.getAttribute('data-service');
    return declared || requestedService();
  }

  function ensureQuoteSheet() {
    if (document.getElementById('quote-sheet') || !document.body) return;

    var backdrop = document.createElement('div');
    backdrop.className = 'quote-sheet-backdrop';
    backdrop.id = 'quote-sheet';
    backdrop.innerHTML =
      '<div class="quote-sheet" role="dialog" aria-modal="true" aria-labelledby="quote-sheet-title">' +
      '  <button type="button" class="quote-sheet-close" aria-label="Close quote form">×</button>' +
      '  <h2 id="quote-sheet-title">Get your free quote</h2>' +
      '  <p class="quote-sheet-sub">Tell us what you need — we\u2019ll follow up to schedule a walkthrough.</p>' +
      '  <div class="quote-sheet-chips" role="radiogroup" aria-label="Service needed">' +
      '    <button type="button" class="chip" data-value="hardscaping" aria-pressed="false">Hardscaping</button>' +
      '    <button type="button" class="chip" data-value="fencing" aria-pressed="false">Fencing</button>' +
      '    <button type="button" class="chip" data-value="lawn-care" aria-pressed="false">Lawn care</button>' +
      '    <button type="button" class="chip" data-value="xeriscaping" aria-pressed="false">Xeriscape</button>' +
      '    <button type="button" class="chip" data-value="fall-cleanup" aria-pressed="false">Fall cleanup</button>' +
      '    <button type="button" class="chip" data-value="winter-prep" aria-pressed="false">Winterize / snow</button>' +
      '  </div>' +
      '  <form action="https://formspree.io/f/mjyvregb" method="POST">' +
      '    <input type="hidden" name="_subject" value="Quick quote — Waxwing Landscaping">' +
      '    <input type="hidden" name="_next" value="https://waxwinglandscaping.com/thank-you">' +
      '    <input type="hidden" name="service" value="">' +
      '    <label class="visually-hidden" for="qs-name">Name</label>' +
      '    <input id="qs-name" name="name" type="text" placeholder="Your name" required autocomplete="name">' +
      '    <label class="visually-hidden" for="qs-contact">Phone or email</label>' +
      '    <input id="qs-contact" name="contact" type="text" placeholder="Phone or email" required>' +
      '    <label class="visually-hidden" for="qs-notes">Project notes</label>' +
      '    <textarea id="qs-notes" name="message" rows="2" placeholder="What are you planning? (optional)"></textarea>' +
      '    <button type="submit" class="quote-sheet-send">Send request</button>' +
      '  </form>' +
      '  <a class="quote-sheet-call" href="tel:+17208930394">Or call (720) 893-0394</a>' +
      '</div>';
    document.body.appendChild(backdrop);

    var sheet = backdrop.querySelector('.quote-sheet');
    var chips = Array.prototype.slice.call(backdrop.querySelectorAll('.chip'));
    var serviceInput = backdrop.querySelector('input[name="service"]');
    var lastTrigger = null;

    function selectedService() {
      var active = chips.filter(function (chip) { return chip.getAttribute('aria-pressed') === 'true'; })[0];
      return active ? active.getAttribute('data-value') : '';
    }

    function syncService() {
      serviceInput.value = selectedService();
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var isOn = chip.getAttribute('aria-pressed') === 'true';
        chips.forEach(function (other) { other.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', isOn ? 'false' : 'true');
        syncService();
      });
    });

    function preselect() {
      var value = serviceFromPage();
      chips.forEach(function (chip) {
        chip.setAttribute('aria-pressed', chip.getAttribute('data-value') === value ? 'true' : 'false');
      });
      syncService();
    }

    function open() {
      lastTrigger = document.activeElement;
      preselect();
      backdrop.classList.add('open');
      document.body.classList.add('sheet-open');
      var firstField = backdrop.querySelector('input[type="text"]');
      if (firstField) firstField.focus();
    }

    function close() {
      backdrop.classList.remove('open');
      document.body.classList.remove('sheet-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    }

    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) close();
    });
    backdrop.querySelector('.quote-sheet-close').addEventListener('click', close);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && backdrop.classList.contains('open')) close();
    });

    // Focus trap
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab' || !backdrop.classList.contains('open')) return;
      var focusable = Array.prototype.slice.call(
        backdrop.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });

    var form = backdrop.querySelector('form');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      syncService();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var sendButton = form.querySelector('.quote-sheet-send');
      sendButton.disabled = true;
      sendButton.textContent = 'Sending…';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (!response.ok) throw new Error('failed');
        window.location.href = '/thank-you';
      }).catch(function () {
        sendButton.disabled = false;
        sendButton.textContent = 'Send request';
        window.location.href = '/contact';
      });
    });

    return { open: open, close: close };
  }

  function ensureMobileCta() {
    if (!document.body) return;

    // The bar ships in the HTML; this only covers pages built before that.
    var bar = document.getElementById('mobile-cta');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'mobile-cta';
      bar.id = 'mobile-cta';
      bar.setAttribute('aria-label', 'Quick contact');
      bar.innerHTML = '<a href="tel:+17208930394">Call</a>' +
        '<button type="button" class="mobile-cta-quote">Get a quote</button>' +
        '<button type="button" aria-label="Hide quick contact bar">×</button>';
      document.body.appendChild(bar);
    }

    var sheet = ensureQuoteSheet();
    bar.querySelector('.mobile-cta-quote').addEventListener('click', function () {
      if (sheet) sheet.open();
      else window.location.href = '/contact';
    });
    bar.querySelector('button[aria-label="Hide quick contact bar"]').addEventListener('click', function () {
      bar.hidden = true;
    });
  }

  function enhanceKeyboardAccess() {
    document.querySelectorAll('.nav-mobile-panel').forEach(function (panel) {
      var toggle = document.querySelector('[aria-controls="' + panel.id + '"]');
      function syncPanel() {
        var open = panel.classList.contains('open');
        panel.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      syncPanel();
      new MutationObserver(syncPanel).observe(panel, { attributes: true, attributeFilter: ['class'] });
    });

    document.querySelectorAll('.lightbox-modal').forEach(function (modal) {
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      var closeButton = modal.querySelector('.lightbox-close');
      if (closeButton) closeButton.setAttribute('aria-label', 'Close image viewer');
      var lastTrigger = null;
      new MutationObserver(function () {
        if (modal.classList.contains('open')) {
          lastTrigger = document.activeElement;
          if (closeButton) closeButton.focus();
        } else if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
          lastTrigger = null;
        }
      }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    });

    // Expose which gallery photo is active to assistive tech.
    var thumbGroups = {};
    document.querySelectorAll('[data-gallery-src]').forEach(function (thumb) {
      var id = thumb.getAttribute('data-gallery-id') || '';
      (thumbGroups[id] = thumbGroups[id] || []).push(thumb);
    });
    Object.keys(thumbGroups).forEach(function (id) {
      thumbGroups[id].forEach(function (thumb) {
        thumb.setAttribute('aria-pressed', thumb.classList.contains('active') ? 'true' : 'false');
      });
    });

    document.querySelectorAll('.gallery-card, .main-photo-container img').forEach(function (trigger) {
      if (!trigger.hasAttribute('tabindex')) trigger.setAttribute('tabindex', '0');
      if (!trigger.hasAttribute('role')) trigger.setAttribute('role', 'button');
      trigger.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          trigger.click();
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      var openMenu = document.querySelector('.nav-mobile-panel.open');
      if (event.key === 'Escape' && openMenu) {
        openMenu.classList.remove('open');
        var menuToggle = document.querySelector('[aria-controls="' + openMenu.id + '"]');
        if (menuToggle) menuToggle.focus();
        return;
      }

      var openModal = document.querySelector('.lightbox-modal.open');
      if (!openModal || event.key !== 'Tab') return;
      var focusable = Array.prototype.slice.call(openModal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  // build.py turns the old inline gallery handlers into data attributes; this
  // hands those clicks back to the page's own openLightbox/switchCasePhoto.
  // Service pages put openLightbox(...) on their photo buttons, but only the
  // case-study pages and work.html define the function and ship the modal, so
  // on the service pages the click did nothing. One guarded implementation
  // here fixes every page at once; any page that already defines its own (the
  // case studies, work.html) keeps it, because their inline scripts run before
  // this deferred file.
  if (typeof window.openLightbox !== 'function') {
    var lbModal = null, lbImg = null, lbCaption = null, lbReturnFocus = null;

    function ensureLightbox() {
      if (lbModal) return lbModal;
      lbModal = document.getElementById('lightbox-modal');
      if (lbModal) lbModal.classList.add('lightbox-shared');
      if (!lbModal) {
        lbModal = document.createElement('div');
        lbModal.className = 'lightbox-modal lightbox-shared';
        lbModal.id = 'lightbox-modal';
        lbModal.setAttribute('role', 'dialog');
        lbModal.setAttribute('aria-modal', 'true');
        lbModal.setAttribute('aria-label', 'Project photo');

        var content = document.createElement('div');
        content.className = 'lightbox-content';

        var close = document.createElement('button');
        close.type = 'button';
        close.className = 'lightbox-close';
        close.setAttribute('aria-label', 'Close photo');
        close.textContent = '\u00d7';

        var img = document.createElement('img');
        img.alt = '';

        var caption = document.createElement('div');
        caption.className = 'lightbox-caption';

        content.appendChild(close);
        content.appendChild(img);
        content.appendChild(caption);
        lbModal.appendChild(content);
        document.body.appendChild(lbModal);
      }
      lbImg = lbModal.querySelector('img');
      lbCaption = lbModal.querySelector('.lightbox-caption');
      return lbModal;
    }

    window.openLightbox = function (src, caption) {
      if (!src) return;
      var modal = ensureLightbox();
      if (!modal || !lbImg) return;
      lbImg.src = src;
      lbImg.alt = caption || '';
      if (lbCaption) lbCaption.textContent = caption || '';
      lbReturnFocus = document.activeElement;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      var close = modal.querySelector('.lightbox-close');
      if (close) close.focus();
    };

    window.closeLightbox = function (event) {
      if (!lbModal || !lbModal.classList.contains('open')) return;
      if (event) {
        var target = event.target;
        var onBackdrop = target === lbModal;
        var onClose = target && target.closest && target.closest('.lightbox-close');
        if (!onBackdrop && !onClose) return;
      }
      lbModal.classList.remove('open');
      document.body.style.overflow = '';
      if (lbImg) lbImg.removeAttribute('src');
      if (lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
      lbReturnFocus = null;
    };

    // Backdrop and close-button clicks. Bound on the document so a modal built
    // later is covered without re-wiring, and only acted on while it is open.
    document.addEventListener('click', function (event) {
      if (!lbModal || !lbModal.classList.contains('open')) return;
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target === lbModal || target.closest('.lightbox-close')) {
        event.preventDefault();
        window.closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && lbModal && lbModal.classList.contains('open')) {
        window.closeLightbox();
      }
    });
  }

  function wireGalleryTriggers() {
    function call(name, args) {
      if (typeof window[name] !== 'function') return false;
      window[name].apply(window, args);
      return true;
    }

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      // Closing: the × button or the backdrop behind the photo.
      var closer = target.closest('.lightbox-close');
      var backdrop = target.classList.contains('lightbox-modal') ? target : null;
      var openModal = closer ? closer.closest('.lightbox-modal') : backdrop;
      if (openModal && openModal.classList.contains('open')) {
        openModal.classList.remove('open');
        document.body.style.overflow = '';
        event.preventDefault();
        return;
      }

      var thumb = target.closest('[data-gallery-src]');
      if (thumb && call('switchCasePhoto', [
        thumb.getAttribute('data-gallery-id') || '',
        thumb.getAttribute('data-gallery-src'),
        thumb.getAttribute('data-gallery-caption') || '',
        thumb
      ])) {
        // Keep aria-pressed in sync so AT users know which photo is showing.
        var groupId = thumb.getAttribute('data-gallery-id') || '';
        document.querySelectorAll('[data-gallery-src][data-gallery-id="' + groupId + '"]').forEach(function (peer) {
          peer.setAttribute('aria-pressed', peer === thumb ? 'true' : 'false');
        });
        event.preventDefault();
        return;
      }

      var trigger = target.closest('[data-lightbox-trigger]');
      if (trigger) {
        var src = trigger.getAttribute('data-lightbox-src') || trigger.getAttribute('src');
        var caption = trigger.hasAttribute('data-lightbox-src')
          ? (trigger.getAttribute('data-lightbox-caption') || '')
          : (trigger.getAttribute('alt') || '');
        if (src && call('openLightbox', [src, caption])) {
          event.preventDefault();
          return;
        }
      }

      var card = target.closest('[data-lightbox-src]');
      if (card && call('openLightbox', [
        card.getAttribute('data-lightbox-src'),
        card.getAttribute('data-lightbox-caption') || ''
      ])) {
        event.preventDefault();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      ensureMobileCta();
      initializeContactForm();
      enhanceKeyboardAccess();
      wireGalleryTriggers();
    });
  } else {
    ensureMobileCta();
    initializeContactForm();
    enhanceKeyboardAccess();
    wireGalleryTriggers();
  }

}());
