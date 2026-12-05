function render() {
  const total = load("budget", 1000);
  const list = load("expenses", []);
  const spent = list.reduce((sum, e) => sum + e.amount, 0);
  const percent = Math.min(100, Math.round((spent / total) * 100));
  $("#total").val(total);
  $("#spent").text("$" + spent);
  $("#left").text("$" + (total - spent));
  $("#bar").css("width", percent + "%").toggleClass("over", spent > total);
  $("#bar").parent().attr("aria-valuenow", percent);
  $("#expenses").html(list.length
    ? list.map((e, i) => `<li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${esc(e.name)}</span><span>$${e.amount} <button class="btn btn-sm del" data-i="${i}" aria-label="${t("delete")}"><i class="bi bi-x-lg"></i></button></span></li>`).join("")
    : `<li class="list-group-item text-muted">${t("empty_exp")}</li>`);
}

$(function () {
  $("#total").on("change", function () {
    save("budget", Math.max(1, Number($(this).val()) || 1));
    render();
  });
  $("#expenseForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#expName").val().trim();
    const amount = Number($("#expAmount").val());
    if (!name || amount <= 0) return;
    const list = load("expenses", []);
    list.push({ name: name, amount: amount });
    save("expenses", list);
    this.reset();
    render();
    const spent = list.reduce((sum, e) => sum + e.amount, 0);
    toast(spent > load("budget", 1000) ? t("over_budget") : t("saved"));
  });
  $("#expenses").on("click", ".del", function () {
    const list = load("expenses", []);
    list.splice($(this).data("i"), 1);
    save("expenses", list);
    toast(t("removed"));
    render();
  });
});
