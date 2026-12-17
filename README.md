# acme-payments

A tiny example for Yonatan Sason's article in The New Stack on code review's address problem. Nothing here is real company code.

A shared payments library whose `getPayment()` returns a `PaymentStatus`. The `add-refunds` branch adds `"refunded"` to that type and would ship as a minor version. Its consumer lives in a separate repository: [acme-admin](https://github.com/jonnysas/acme-admin).

## Try it

```sh
git clone https://github.com/jonnysas/acme-payments
git clone https://github.com/jonnysas/acme-admin
cd acme-payments
npm install
git checkout add-refunds
npx @cocycles/bitx impact --repo ../acme-admin
```

`npm install` brings in TypeScript, which bitx uses to judge type changes. bitx reports the change as `breaking · major`, because `getPayment()` now returns a value that older readers never handled. It also type-checks the admin app as safe, because its `switch` ends in a `default` branch. That gap between "it compiles" and "it's right" is what the article is about.
