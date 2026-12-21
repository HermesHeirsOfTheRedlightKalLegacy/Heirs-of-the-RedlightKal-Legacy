'use strict';
// Only a verified, dedicated HTTPS host belongs here. No keys, tokens or passwords.
(() => {
  const accountOrigin = "";
  const trusted = /^https:\/\/(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,63}$/.test(accountOrigin)
    && !accountOrigin.endsWith('.github.io');
  const local = ['http://127.0.0.1:8787', 'http://localhost:8787'].includes(location.origin);
  const target = local ? location.origin : trusted ? accountOrigin : '';
  function connect() {
    const active = Boolean(target);
    document.querySelector('#account-open').hidden = !active;
    document.querySelector('#account-closed').hidden = active;
    const lang = document.documentElement.lang === 'en' ? 'en' : 'de';
    for (const link of document.querySelectorAll('[data-account]')) {
      link.href = active ? target+'/konto/'+link.dataset.account+'?lang='+lang : '#konto';
    }
    const header = document.querySelector('.user-button');
    header.title = active ? (lang==='en'?'Sign in or create a game account':'Anmelden oder Spielkonto erstellen')
                          : (lang==='en'?'Game account information':'Informationen zum Spielerzugang');
  }
  document.addEventListener('heirs-language',connect);
  connect();
})();
