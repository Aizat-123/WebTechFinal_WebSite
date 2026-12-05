function render() {
  const selected = $("#dest").val() || load("picked", 1);
  const options = api.destinations().map((d) =>
    `<option value="${d.id}">${d[lang].name}, ${d[lang].country}</option>`).join("");
  $("#dest").html(options).val(selected);
  $("#popular").html(api.destinations().slice(0, 4).map(destCard).join(""));
}

$(function () {
  $("#start").attr("min", new Date().toISOString().slice(0, 10));

  $("#tripForm").on("submit", function (e) {
    e.preventDefault();
    const start = $("#start").val();
    const end = $("#end").val();
    if (!start || !end || end < start) {
      toast(t("err_dates"));
      return;
    }
    save("trip", { dest: Number($("#dest").val()), start: start, end: end, people: $("#people").val() });
    save("plan", []);
    location.href = "planner.html";
  });
});
