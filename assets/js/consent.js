/* Freitas Racing — cookie notice and third-party embed consent.
   Stores only the visitor's own choice, in localStorage, and loads the
   Jotform application form only after that choice is made. */
(function () {
  'use strict';

  var KEY = 'fr-consent-v1';

  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) {}
  }
  function clear() {
    try { window.localStorage.removeItem(KEY); } catch (e) {}
  }

  /* ---------- third-party embeds ---------- */

  function buildEmbed(host) {
    var iframe = document.createElement('iframe');
    iframe.src = host.getAttribute('data-src');
    iframe.title = host.getAttribute('data-title') || 'Application form';
    iframe.loading = 'lazy';
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'clipboard-write');
    iframe.style.height = (host.getAttribute('data-height') || '620') + 'px';
    host.innerHTML = '';
    host.appendChild(iframe);
  }

  function buildPrompt(host) {
    if (host.querySelector('.consent-embed-prompt')) { return; }
    var wrap = document.createElement('div');
    wrap.className = 'consent-embed-prompt';

    var copy = document.createElement('p');
    var heading = document.createElement('strong');
    heading.textContent = 'Form hosted by Jotform';
    copy.appendChild(heading);
    copy.appendChild(document.createTextNode(
      'The application form below is provided by Jotform, a third-party service. Loading it lets Jotform set cookies and receive what you type. Nothing loads until you choose.'
    ));

    var actions = document.createElement('div');
    actions.className = 'consent-embed-actions';

    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Load the form';
    button.addEventListener('click', function () {
      write('all');
      applyEmbeds('all');
      hideBanner();
    });

    var link = document.createElement('a');
    link.href = host.getAttribute('data-policy') || 'cookies.html';
    link.textContent = 'What this involves';

    actions.appendChild(button);
    actions.appendChild(link);
    wrap.appendChild(copy);
    wrap.appendChild(actions);

    host.innerHTML = '';
    host.appendChild(wrap);
  }

  function applyEmbeds(state) {
    var hosts = document.querySelectorAll('[data-consent-embed]');
    for (var i = 0; i < hosts.length; i++) {
      if (state === 'all') { buildEmbed(hosts[i]); } else { buildPrompt(hosts[i]); }
    }
  }

  /* ---------- notice ---------- */

  var banner = null;

  function hideBanner() {
    if (banner) { banner.hidden = true; }
    document.body.classList.remove('fr-consent-open');
  }

  function choose(state) {
    write(state);
    applyEmbeds(state);
    hideBanner();
  }

  function showBanner() {
    if (!banner) { return; }
    banner.hidden = false;
    document.body.classList.add('fr-consent-open');
  }

  function buildBanner() {
    var el = document.createElement('div');
    el.className = 'fr-consent';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Cookie and privacy choices');
    el.hidden = true;

    var copy = document.createElement('p');
    var strong = document.createElement('strong');
    strong.textContent = 'Cookies, kept to a minimum.';
    copy.appendChild(strong);
    copy.appendChild(document.createTextNode(
      ' This site sets no cookies of its own. The sponsor application is hosted by Jotform and can set cookies, so it stays paused until you say otherwise. Page counts are anonymous and cookie-free either way.'
    ));

    var row = document.createElement('div');
    row.className = 'fr-consent-row';

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'consent-accept';
    accept.textContent = 'Accept all';
    accept.addEventListener('click', function () { choose('all'); });

    var essential = document.createElement('button');
    essential.type = 'button';
    essential.className = 'consent-essential';
    essential.textContent = 'Only necessary';
    essential.addEventListener('click', function () { choose('essential'); });

    var policy = document.createElement('a');
    policy.href = 'cookies.html';
    policy.textContent = 'Cookie policy';

    row.appendChild(accept);
    row.appendChild(essential);
    row.appendChild(policy);
    el.appendChild(copy);
    el.appendChild(row);
    return el;
  }

  function init() {
    if (!document.body) { return; }
    banner = buildBanner();
    document.body.appendChild(banner);

    var state = read();
    applyEmbeds(state);
    if (!state) { showBanner(); }

    document.addEventListener('click', function (event) {
      var settings = event.target.closest ? event.target.closest('[data-consent-settings]') : null;
      if (!settings) { return; }
      event.preventDefault();
      clear();
      applyEmbeds(null);
      showBanner();
      if (banner) {
        var first = banner.querySelector('button');
        if (first) { first.focus(); }
      }
      if (settings.hasAttribute('data-consent-settings-scroll') === false && banner) {
        banner.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
