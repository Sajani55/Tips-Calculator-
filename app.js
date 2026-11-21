/* UI layer: reads inputs, calls calculate(), shows results. */
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
let tipPct = 15;

[10, 15, 18, 20].forEach((p) => {
  const b = document.createElement("button");
  b.textContent = p + "%";
  b.dataset.p = p;
  b.onclick = () => { tipPct = p; $("custom").value = ""; update(); };
  $("pcts").appendChild(b);
});

function show(r) {
  $("oTip").textContent = money(r.tip);
  $("oTotal").textContent = money(r.total);
  $("oEach").textContent = money(r.perPerson);
}

function update() {
  const custom = $("custom").value;
  const pct = custom !== "" ? Number(custom) : tipPct;
  document.querySelectorAll("#pcts button").forEach((b) =>
    b.classList.toggle("on", custom === "" && Number(b.dataset.p) === tipPct));
  $("err").textContent = "";
  if ($("bill").value === "") { show({ tip: 0, total: 0, perPerson: 0 }); return; }
  try {
    show(calculate(Number($("bill").value), pct, Number($("people").value), $("round").checked));
  } catch (e) {
    $("err").textContent = e.message;
    show({ tip: 0, total: 0, perPerson: 0 });
  }
}

["bill", "custom", "people", "round"].forEach((id) => $(id).addEventListener("input", update));
update();
