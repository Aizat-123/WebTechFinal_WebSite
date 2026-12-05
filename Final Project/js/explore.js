let region = "All";
let sortBy = "rating";

function render() {
  const regions = ["All", ...new Set(api.destinations().map((d) => d.region))];
  $("#chips").html(regions.map((r) => `<button class="chip ${r === region ? "on" : ""}" data-r="${r}" aria-pressed="${r === region}">${t(r === "All" ? "all" : "r_" + r)}</button>`).join(""));
  const word = $("#search").val().trim().toLowerCase();
  const items = api.destinations()
    .filter((d) => (region === "All" || d.region === region) &&
      `${d[lang].name} ${d[lang].country}`.toLowerCase().includes(word))
    .sort((a, b) => (sortBy === "price" ? a.price - b.price : b.rating - a.rating));
  $("#list").hide().html(items.length ? items.map(destCard).join("") : `<p>${t("no_results")}</p>`).fadeIn(250);
}

$(function () {
  $("#chips").on("click", ".chip", function () {
    region = $(this).data("r");
    render();
  });
  $("#sort").on("change", function () {
    sortBy = $(this).val();
    render();
  });
  $("#search").on("input", render);
});
