// Lets this website save files the ordinary way (an in-browser download). Nothing is uploaded.
window.claude = { use: async name => name !== 'downloads' ? null : { save: async ({ filename, data }) => {
  const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
  a.href = u; a.download = filename; a.hidden = true; (document.querySelector('dialog[open]') || document.body).append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000); return { status: 'saved' };
} } };
