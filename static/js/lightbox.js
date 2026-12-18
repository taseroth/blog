(() => {
  const previewSelector = '.post .imageblock.image-preview .content a';
  let dialog;
  let fullImage;

  const getDialog = () => {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    fullImage = document.createElement('img');
    dialog.appendChild(fullImage);
    dialog.addEventListener('click', () => dialog.close());
    document.body.appendChild(dialog);
    return dialog;
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest(previewSelector);
    if (!link) return;
    event.preventDefault();
    const preview = link.querySelector('img');
    getDialog().showModal();
    fullImage.src = link.href;
    fullImage.alt = preview ? preview.alt : '';
  });
})();
