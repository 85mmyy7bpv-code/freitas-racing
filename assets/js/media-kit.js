(() => {
  const printButton = document.getElementById('media-kit-print');
  if (!printButton) return;
  printButton.addEventListener('click', () => window.print());
})();
