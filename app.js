// Invoice tracker — DOM wiring. Data lives in localStorage, on this device only.
var KEY = "invoice-tracker-invoices-v1";
var state = load();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch (e) { return []; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

function render() {
  var filter = document.getElementById("filter").value;
  var list = filterByStatus(state, filter);
  var tbody = document.getElementById("rows");
  tbody.innerHTML = "";
  list.forEach(function (inv) {
    var tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + inv.date + "</td><td>" + esc(inv.client) + "</td><td>" + esc(inv.item) + "</td>" +
      "<td>" + inv.qty + "</td><td>" + formatBDT(inv.price) + "</td><td>" + formatBDT(inv.total) + "</td>" +
      "<td>" + inv.status + "</td>";
    var td = document.createElement("td");
    if (inv.status !== "Paid") {
      var b = document.createElement("button");
      b.textContent = "Mark paid";
      b.addEventListener("click", function () { state = markPaid(state, inv.id); save(); render(); });
      td.appendChild(b);
    }
    var del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "danger";
    del.addEventListener("click", function () {
      if (confirm("Delete this invoice?")) { state = state.filter(function (x) { return x.id !== inv.id; }); save(); render(); }
    });
    td.appendChild(del);
    tr.appendChild(td);
    tbody.appendChild(tr);
  });
  var t = totals(state);
  document.getElementById("total-billed").textContent = formatBDT(t.billed);
  document.getElementById("total-received").textContent = formatBDT(t.received);
  document.getElementById("total-outstanding").textContent = formatBDT(t.outstanding);
  document.getElementById("count").textContent = t.count + " invoice" + (t.count === 1 ? "" : "s");
  document.getElementById("empty").hidden = list.length > 0;
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

document.getElementById("invoice-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var err = document.getElementById("form-error");
  try {
    var inv = newInvoice({
      client: document.getElementById("client").value,
      item: document.getElementById("item").value,
      qty: document.getElementById("qty").value,
      price: document.getElementById("price").value,
      date: document.getElementById("date").value,
      status: document.getElementById("status").value,
    });
    state.push(inv);
    save();
    render();
    e.target.reset();
    err.textContent = "";
  } catch (ex) { err.textContent = ex.message; }
});

document.getElementById("filter").addEventListener("change", render);
document.getElementById("export").addEventListener("click", function () {
  var blob = new Blob([toCSV(state)], { type: "text/csv" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "invoices.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});
document.getElementById("clear").addEventListener("click", function () {
  if (confirm("Delete ALL invoices? This cannot be undone.")) { state = []; save(); render(); }
});

render();
