// Shared by background.js, options.js, the injected page fill, and test.js.
// `var`/function declarations (not const) so re-injecting on a second click doesn't throw.
var DEFAULT_SETTINGS = { domains: ['localhost'], emailPrefix: 'person', password: '' };
var FIRST_NAMES = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken'];
var LAST_NAMES = ['Lovelace', 'Hopper', 'Turing', 'Torvalds', 'Hamilton', 'Ritchie', 'Liskov', 'Thompson'];

function matchesDomain(host, domains) {
  host = host.toLowerCase();
  return domains.some((d) => {
    d = d.trim().replace(/^\.+/, '').toLowerCase();
    return d !== '' && (host === d || host.endsWith('.' + d));
  });
}

function pad(n) { return String(n).padStart(2, '0'); }
function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

// shortcut: unique to the second; two fills in the same second share an email.
function testData(settings, now = new Date()) {
  const stamp = now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) +
    pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
  return {
    email: `${settings.emailPrefix}-${stamp}@example.com`,
    phone: '20255501' + pad(Math.floor(Math.random() * 100)), // 555-01XX is the reserved fictional range
    firstName: pick(FIRST_NAMES),
    lastName: pick(LAST_NAMES),
    password: settings.password,
  };
}

// Which test value an input wants, from its type/autocomplete and its name, id, placeholder and label text.
function fieldFor({ type = '', autocomplete = '', text = '' }) {
  const auto = { email: 'email', tel: 'phone', 'tel-national': 'phone', 'given-name': 'firstName',
    'family-name': 'lastName', 'new-password': 'password', 'current-password': 'password' }[autocomplete];
  if (auto) return auto;
  if (type === 'email') return 'email';
  if (type === 'password') return 'password';
  if (type === 'tel') return 'phone';
  text = text.toLowerCase();
  if (/e-?mail/.test(text)) return 'email';
  if (/password/.test(text)) return 'password';
  if (/phone|mobile|\btel\b/.test(text)) return 'phone';
  if (/first.?name|given|fname/.test(text)) return 'firstName';
  if (/last.?name|family|surname|lname/.test(text)) return 'lastName';
  return null;
}

// Runs in the page. Returns how many fields were filled; password fields are skipped until one is set in Options.
function fillPage(settings) {
  const data = testData(settings);
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  let filled = 0;
  for (const el of document.querySelectorAll('input')) {
    if (el.disabled || el.readOnly || el.type === 'hidden') continue;
    const label = [...(el.labels || [])].map((l) => l.textContent).join(' ');
    const key = fieldFor({
      type: el.type,
      autocomplete: el.autocomplete,
      text: [el.name, el.id, el.placeholder, el.getAttribute('aria-label'), label].join(' '),
    });
    if (!key || !data[key]) continue;
    setValue.call(el, data[key]); // native setter so React/Stimulus-controlled inputs see the change
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    filled++;
  }
  return filled;
}

if (typeof module !== 'undefined') module.exports = { matchesDomain, testData, fieldFor, DEFAULT_SETTINGS };
