# Invoice & Order Tracker — small business tool (BDT)

A simple invoice and order tracker for a small shop or freelancer, in taka. Add invoices, see what is billed, received and still outstanding, mark invoices paid, and export everything to CSV.

Live site (GitHub Pages, once enabled): https://fardin6490.github.io/invoice-tracker/

## What it does

- Add an invoice: client, item/work, quantity, unit price (BDT), date, status (Unpaid / Paid / Overdue).
- Totals at the top: total billed, received, and outstanding.
- Filter by status, mark an invoice paid, delete one invoice, or delete all.
- **Export CSV** — download all invoices as a spreadsheet file.
- Data is saved in your browser only (localStorage). Nothing is uploaded anywhere, and there is no account.

## How to run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Tests

The totals, validation, and CSV export are tested in Node (no dependencies):

```bash
node tests/test-logic.js
```

## What I learned

- Keeping money math in whole cents (rounding to 2 decimals) so totals never drift.
- Storing data in localStorage and rebuilding the table from it.
- Building a CSV export that quotes names with commas correctly.

## Find me

- Portfolio: https://fardin6490.github.io/sm_fardin/
- GitHub: https://github.com/Fardin6490
