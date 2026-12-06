    (function () {
      const buttons = document.querySelectorAll('[data-set-lang]');
      const blocks  = document.querySelectorAll('[data-lang]');

      function setLang(lang) {
        document.documentElement.lang = lang;
        buttons.forEach(btn => {
          btn.classList.toggle('active', btn.dataset.setLang === lang);
        });
        blocks.forEach(el => {
          el.classList.toggle('active', el.dataset.lang === lang);
        });
        try { localStorage.setItem('ucm.privacy.lang', lang); } catch (e) {}
      }

      // Initial language: stored preference → browser language → English
      let initial = 'en';
      try {
        const stored = localStorage.getItem('ucm.privacy.lang');
        if (stored === 'en' || stored === 'pt-BR') {
          initial = stored;
        } else if ((navigator.language || '').toLowerCase().startsWith('pt')) {
          initial = 'pt-BR';
        }
      } catch (e) {}
      setLang(initial);
      document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

      buttons.forEach(btn => {
        btn.addEventListener('click', () => setLang(btn.dataset.setLang));
      });
    })();
  
