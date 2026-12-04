var assert = require("assert");
var L = require("../logic.js");

// Totals
var inv1 = L.newInvoice({ client: "Rahim Store", item: "Notebook", qty: 2, price: 3.5, status: "Unpaid" });
var inv2 = L.newInvoice({ client: "Sara", item: "Pen pack", qty: 10, price: 2, status: "Paid" });
var inv3 = L.newInvoice({ client: "Arif", item: "Stapler", qty: 1, price: 8, status: "Overdue" });
assert.strictEqual(inv1.total, 7);
assert.deepStrictEqual(L.totals([inv1, inv2, inv3]), { billed: 35, received: 20, outstanding: 15, count: 3 });

// Validation
assert.throws(function () { L.newInvoice({ client: "", item: "x", qty: 1, price: 1 }); }, /client name/);
assert.throws(function () { L.newInvoice({ client: "A", item: "x", qty: 0, price: 1 }); }, /qty/);
assert.throws(function () { L.newInvoice({ client: "A", item: "x", qty: 1, price: -5 }); }, /price/);

// Mark paid + filter
var paid = L.markPaid([inv1, inv2], inv1.id);
assert.strictEqual(paid[0].status, "Paid");
assert.strictEqual(paid[1].status, "Paid");
assert.strictEqual(L.filterByStatus([inv1, inv2, inv3], "Unpaid").length, 1);
assert.strictEqual(L.filterByStatus([inv1, inv2, inv3], "All").length, 3);

// CSV
var csv = L.toCSV([inv1]);
assert.ok(csv.indexOf("Invoice,Date,Client,Item,Qty,Unit Price (BDT),Total (BDT),Status") === 0);
assert.ok(csv.indexOf("Rahim Store") !== -1);
assert.ok(csv.indexOf("7.00") !== -1);

// BDT formatting
assert.strictEqual(L.formatBDT(104.5), "৳104.50");

console.log("invoice-tracker logic: all tests passed");
