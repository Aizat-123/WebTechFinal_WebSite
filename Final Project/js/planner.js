function defaultTrip() {
  const start = new Date();
  const end = new Date(Date.now() + 3 * 86400000);
  return { dest: 1, start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10), people: "2" };
}

const trip = load("trip", defaultTrip());

function daysCount() {
  const days = Math.round((new Date(trip.end) - new Date(trip.start)) / 86400000) + 1;
  return Math.min(Math.max(days, 1), 30);
}

function render() {
  const d = api.destinations().find((x) => x.id === trip.dest);
  const image = new URL(d.image, document.baseURI).href;
  $("#tripInfo").html(`<div class="trip-head" style="--img:url('${image}')">
    <h2>${t("trip_to")} ${d[lang].name}</h2>
    <p>${fmtDate(trip.start)} → ${fmtDate(trip.end)} • ${trip.people} ${t("travelers")}</p>
    <a href="index.html" class="btn btn-light btn-sm">${t("plan_trip")}</a></div>`);

  const current = $("#day").val() || 1;
  const plan = load("plan", []);
  let options = "";
  let board = "";
  for (let day = 1; day <= daysCount(); day++) {
    options += `<option value="${day}">${t("day")} ${day}</option>`;
    const items = plan.map((p, index) => ({ ...p, index })).filter((p) => p.day === day);
    board += `<div class="col-md-6 col-lg-4"><div class="card h-100 p-3 border-0 shadow-sm"><h3 class="h6">${t("day")} ${day}</h3>
      ${items.length ? items.map((p) => `<div class="d-flex justify-content-between"><span>${esc(p.text)}</span><button class="btn btn-sm del" data-i="${p.index}" aria-label="${t("delete")}"><i class="bi bi-x-lg"></i></button></div>`).join("") : `<small class="text-muted">${t("empty_plan")}</small>`}
    </div></div>`;
  }
  $("#day").html(options).val(current);
  $("#board").html(board);
}

$(function () {
  $("#addForm").on("submit", function (e) {
    e.preventDefault();
    const text = $("#activity").val().trim();
    if (!text) return;
    const plan = load("plan", []);
    plan.push({ day: Number($("#day").val()), text: text });
    save("plan", plan);
    $("#activity").val("");
    toast(t("saved"));
    render();
  });
  $("#board").on("click", ".del", function () {
    const plan = load("plan", []);
    plan.splice($(this).data("i"), 1);
    save("plan", plan);
    toast(t("removed"));
    render();
  });
});
