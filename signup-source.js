(() => {
  const allowed = new Set(['instagram', 'threads', 'pinterest', 'google-ads']);
  const values = new URLSearchParams(location.search).getAll('from');
  if (values.length !== 1 || !allowed.has(values[0])) return;
  const tag = values[0];

  for (const link of document.querySelectorAll('a[data-keep-source]')) {
    const next = new URL(link.href, location.href);
    if (next.origin !== location.origin) continue;
    next.searchParams.set('from', tag);
    link.href = next.href;
  }

  for (const input of document.querySelectorAll('form.cta-form input[name="source"]')) {
    input.value = tag;
    input.disabled = false;
  }
})();
