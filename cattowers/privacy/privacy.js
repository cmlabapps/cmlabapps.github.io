(() => {
  'use strict';

  const root = document.documentElement;
  const meta = document.querySelector('meta[name="description"]');
  const copy = {
    en: {
      title: document.title,
      description: meta.content,
      languages: 'Language'
    },
    es: {
      title: 'Política de privacidad | Cat Towers TD',
      description: 'Privacidad en Cat Towers TD para Android. Gestiona tu partida, los avisos, la publicidad, las compras y tus datos de Google Play Juegos.',
      languages: 'Idioma'
    }
  };

  // A shared section link also selects its language. No storage or cookies needed.
  function language() {
    const section = location.hash.match(/^#(en|es)(?:-|$)/);
    if (section) return section[1];
    const query = new URLSearchParams(location.search).get('lang');
    if (query === 'en' || query === 'es') return query;
    const preferred = (navigator.languages || [navigator.language])
      .map(value => value.toLowerCase().split('-')[0]);
    return preferred.find(value => value === 'es' || value === 'en') || 'en';
  }

  function localize() {
    const lang = language();
    root.lang = lang;
    root.dataset.language = lang;
    document.title = copy[lang].title;
    meta.content = copy[lang].description;
    const nav = document.querySelector('.language');
    if (!nav) return;
    nav.setAttribute('aria-label', copy[lang].languages);
    nav.querySelectorAll('a').forEach(link => {
      if (link.lang === lang) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  // Set the language before the first paint. The two static articles also work without scripts.
  localize();
  document.addEventListener('DOMContentLoaded', localize);
  window.addEventListener('hashchange', () => {
    localize();
    const id = location.hash.slice(1);
    if (id === 'es' || id === 'en') window.scrollTo(0, 0);
    else document.getElementById(id)?.scrollIntoView();
  });
})();
