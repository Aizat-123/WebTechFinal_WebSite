const rules = {
  name: (v) => v.trim().length >= 2,
  email: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),
  message: (v) => v.trim().length >= 10
};

function check(id) {
  const ok = rules[id]($("#" + id).val());
  $("#" + id).toggleClass("is-invalid", !ok).toggleClass("is-valid", ok);
  return ok;
}

$("#form input, #form textarea").on("input", function () {
  check(this.id);
});

$("#form").on("submit", function (e) {
  e.preventDefault();
  const allOk = Object.keys(rules).map(check).every(Boolean);
  if (allOk) {
    $("#done").removeClass("d-none");
    this.reset();
    $("#form .form-control").removeClass("is-valid");
  }
});
