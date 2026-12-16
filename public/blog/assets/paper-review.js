(() => {
  const buttons = document.querySelectorAll('[data-language]');
  function setLanguage(language) {
    const selected = language === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = selected;
    document.querySelectorAll('[data-content-language]').forEach(section => {
      section.hidden = section.dataset.contentLanguage !== selected;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === selected)));
    const url = new URL(location.href);
    if (selected === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', 'ko');
    history.replaceState(null, '', url);
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  setLanguage(new URL(location.href).searchParams.get('lang'));
})();
