'use strict';
(() => {
  document.documentElement.classList.add('api-copy-ready');
  const status = document.getElementById('api-copy-status');
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const code = document.getElementById(button.dataset.copy);
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        status.textContent = 'Code copied to clipboard.';
        setTimeout(() => { button.textContent = 'Copy'; }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Selected';
        status.textContent = 'Code selected. Use your system copy command.';
        setTimeout(() => { button.textContent = 'Copy'; }, 1800);
      }
    });
  });
})();
