// Sends the support form without leaving the page, with the attached file if there is one.
// Without JavaScript the form still posts to the same address, without the file.
(() => {
  const form = document.querySelector('[data-support-form]');
  if (!form || !window.fetch || !window.FileReader) return;

  const MAX_BYTES = 5 * 1024 * 1024;
  const status = form.querySelector('[data-status]');
  const button = form.querySelector('button[type="submit"]');
  const done = document.querySelector('[data-support-done]');

  const show = (text, problem) => {
    status.textContent = text;
    status.classList.toggle('support-form__status--problem', Boolean(problem));
  };

  const read = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const file = form.elements.attachment.files[0];
    if (file && file.size > MAX_BYTES) {
      show('The file is larger than 5 MB. Please attach a smaller one.', true);
      form.elements.attachment.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    delete data.attachment;
    button.disabled = true;
    show('Sending…');
    try {
      if (file) data.file = { name: file.name, type: file.type, data: await read(file) };
      const response = await fetch(form.action, { method: 'POST', body: JSON.stringify(data) });
      const result = await response.json();
      if (!result.ok) {
        show(result.error, true);
        return;
      }
      form.hidden = true;
      done.querySelector('[data-reference]').textContent = result.reference;
      done.querySelector('[data-email]').textContent = data.email;
      done.hidden = false;
      done.focus();
    } catch (error) {
      show('The message could not be sent. Check your connection and try again.', true);
    } finally {
      button.disabled = false;
    }
  });
})();
