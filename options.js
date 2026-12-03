const $ = (id) => document.getElementById(id);
chrome.storage.sync.get(DEFAULT_SETTINGS).then((s) => {
  $('domains').value = s.domains.join('\n');
  $('emailPrefix').value = s.emailPrefix;
  $('password').value = s.password;
});
$('save').addEventListener('click', async () => {
  await chrome.storage.sync.set({
    domains: $('domains').value.split('\n').map((d) => d.trim()).filter(Boolean),
    emailPrefix: $('emailPrefix').value.trim() || DEFAULT_SETTINGS.emailPrefix,
    password: $('password').value,
  });
  $('status').textContent = 'Saved';
});
