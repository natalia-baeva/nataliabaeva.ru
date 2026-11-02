'use strict';
const copyButton = document.getElementById('copy-phone');
const copyStatus = document.getElementById('copy-status');
if (copyButton && copyStatus && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('+79378623579');
      copyStatus.textContent = 'Номер скопирован: +7 (937) 862-35-79';
    } catch {
      copyStatus.textContent = 'Выделите и скопируйте номер выше: +7 (937) 862-35-79';
    }
  });
}
