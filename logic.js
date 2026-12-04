// Invoice & order tracker — pure logic, no DOM. Also loaded by tests under Node.
// All money is in BDT (taka). Dates are "YYYY-MM-DD" strings.

function newInvoice(data) {
  if (!data.client || !String(data.client).trim()) throw new Error("client name is required");
  if (!data.item || !String(data.item).trim()) throw new Error("item is required");
  var qty = Number(data.qty);
  var price = Number(data.price);
  if (!Number.isFinite(qty) || qty <= 0) throw new Error("qty must be above 0");
  if (!Number.isFinite(price) || price < 0) throw new Error("price must not be negative");
  var status = data.status || "Unpaid";
  if (["Unpaid", "Paid", "Overdue"].indexOf(status) === -1) throw new Error("unknown status: " + status);
  return {
    id: data.id || ("inv-" + Date.now().toString(36) + Math.floor(Math.random() * 1000)),
    client: String(data.client).trim(),
    item: String(data.item).trim(),
    qty: qty,
    price: price,
    total: Math.round(qty * price * 100) / 100,
    date: data.date || new Date().toISOString().slice(0, 10),
    status: status,
  };
}

function totals(invoices) {
  var billed = 0, received = 0, outstanding = 0;
  invoices.forEach(function (inv) {
    billed += inv.total;
    if (inv.status === "Paid") received += inv.total;
    else outstanding += inv.total;
  });
  return {
    billed: round2(billed),
    received: round2(received),
    outstanding: round2(outstanding),
    count: invoices.length,
  };
}

function round2(n) { return Math.round(n * 100) / 100; }

function filterByStatus(invoices, status) {
  if (!status || status === "All") return invoices.slice();
  return invoices.filter(function (inv) { return inv.status === status; });
}

function markPaid(invoices, id) {
  return invoices.map(function (inv) {
    return inv.id === id ? Object.assign({}, inv, { status: "Paid" }) : inv;
  });
}

function toCSV(invoices) {
  var lines = ["Invoice,Date,Client,Item,Qty,Unit Price (BDT),Total (BDT),Status"];
  invoices.forEach(function (inv) {
    lines.push([inv.id, inv.date, csvCell(inv.client), csvCell(inv.item), inv.qty, inv.price.toFixed(2), inv.total.toFixed(2), inv.status].join(","));
  });
  return lines.join("\n");
}

function csvCell(value) {
  var s = String(value);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function formatBDT(n) {
  return "৳" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

if (typeof module !== "undefined") {
  module.exports = { newInvoice, totals, filterByStatus, markPaid, toCSV, formatBDT };
}
