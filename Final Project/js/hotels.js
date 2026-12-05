function hotelCard(h) {
  return `<div class="col-12 col-md-6 col-lg-4">
    <div class="card h-100 border-0 shadow-sm">
      <img class="hotel-img" src="${h.image}" alt="${h.name}" loading="lazy" onerror="this.remove()">
      <div class="card-body">
        <b>${h.name}</b> <span class="rating">${h.rating}</span>
        <p class="my-2">${t("city_" + h.city)} • $${h.price} ${t("per_night")}</p>
        <button class="btn btn-brand btn-sm view" data-id="${h.id}">${t("view")}</button>
      </div>
    </div></div>`;
}

function render() {
  const word = $("#search").val().trim().toLowerCase();
  const found = api.hotels().filter((h) =>
    `${h.name} ${h.city} ${t("city_" + h.city)}`.toLowerCase().includes(word));
  $("#hotels").html(found.length ? found.map(hotelCard).join("") : `<p>${t("no_results")}</p>`);
  const visited = api.history().map((id) => api.hotels().find((h) => h.id === id));
  $("#history").html(visited.length ? visited.map(hotelCard).join("") : `<p>${t("no_history")}</p>`);
}

$(function () {
  $("#search").on("input", render);
  $(document).on("click", ".view", function () {
    const h = api.hotels().find((x) => x.id === $(this).data("id"));
    openModal(h.name, `<img class="w-100 rounded mb-3" src="${h.image}" alt="${h.name}" onerror="this.remove()">
      <p>${t("city_" + h.city)} • ${h.rating}/10 • $${h.price} ${t("per_night")}</p>`);
    api.visit(h.id);
    render();
  });
});
