(() => {
  const values = new URLSearchParams(location.search).getAll('from');
  if (values.length !== 1 || values[0] !== 'instagram') return;

  for (const link of document.querySelectorAll('a[data-keep-source]')) {
    const next = new URL(link.href, location.href);
    if (next.origin !== location.origin) continue;
    next.searchParams.set('from', 'instagram');
    link.href = next.href;
  }

  for (const input of document.querySelectorAll('form.cta-form input[name="source"]')) {
    input.disabled = false;
  }
})();
