// node test.js
const assert = require('assert');
const { matchesDomain, testData, fieldFor, DEFAULT_SETTINGS } = require('./lib.js');

assert.deepStrictEqual(DEFAULT_SETTINGS.domains, ['localhost']);
assert.strictEqual(DEFAULT_SETTINGS.password, ''); // no credential ships in source
assert(matchesDomain('localhost', ['localhost']));
assert(matchesDomain('app.localhost', ['localhost']));
assert(matchesDomain('a.b.example.dev', ['example.dev']));
assert(matchesDomain('foo.localhost', ['.localhost']));
assert(!matchesDomain('evilexample.dev', ['example.dev']));
assert(!matchesDomain('example.com', ['localhost', 'example.dev']));

const d = testData({ emailPrefix: 'qa', password: 'pw' }, new Date(2026, 11, 3, 9, 5, 7));
assert.strictEqual(d.email, 'qa-20261203090507@example.com');
assert.strictEqual(d.password, 'pw');
assert.match(d.phone, /^20255501\d\d$/);
assert(d.firstName && d.lastName);

assert.strictEqual(fieldFor({ type: 'email' }), 'email');
assert.strictEqual(fieldFor({ type: 'password', text: 'password_confirmation' }), 'password');
assert.strictEqual(fieldFor({ type: 'password', text: 'Confirm password' }), 'password');
assert.strictEqual(fieldFor({ type: 'tel' }), 'phone');
assert.strictEqual(fieldFor({ autocomplete: 'given-name' }), 'firstName');
assert.strictEqual(fieldFor({ type: 'text', text: 'user[first_name] user_first_name' }), 'firstName');
assert.strictEqual(fieldFor({ type: 'text', text: 'user[last_name]' }), 'lastName');
assert.strictEqual(fieldFor({ type: 'text', text: 'Phone number' }), 'phone');
assert.strictEqual(fieldFor({ type: 'text', text: 'street address' }), null);
console.log('ok');
