# Test Data Filler

Chrome extension that fills sign-up forms with test data on the domains you allow
(default: `localhost` and `*.localhost`).

| Field      | Value                                                     |
|------------|-----------------------------------------------------------|
| Email      | `<prefix>-YYYYMMDDHHMMSS@example.com` (unique per second) |
| Phone      | `20255501XX` (fictional 555-01XX range)                   |
| First/last | random from a short list                                  |
| Password   | the one you set in Options (also fills confirm fields)    |

## Install
1. `chrome://extensions` → enable Developer mode → **Load unpacked** → pick this folder.
2. Pin the extension, then right-click it → **Options** and set:
   - **Allowed domains** — add any non-local dev/staging domains here.
   - **Email prefix** — defaults to `person`.
   - **Password** — no default; password fields stay empty until set.

Settings live in your Chrome profile (`chrome.storage.sync`), not in this repo,
so environment domains and credentials never get committed.

## Use
Click the toolbar icon or press **Alt+Shift+F**. The badge shows how many fields
were filled, or `off` if the site isn't an allowed domain.

## Test
`node test.js`
