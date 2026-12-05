const pages = [["index.html", "home"], ["explore.html", "explore"], ["hotels.html", "hotels"], ["planner.html", "planner"], ["budget.html", "budget"], ["blog.html", "blog"], ["contact.html", "contact"]];
let lang = localStorage.getItem("lang") || "en";

function t(key) {
  return translations[lang][key];
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function fmtDate(iso) {
  const locales = { en: "en-US", ru: "ru-RU", kk: "kk-KZ" };
  const date = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  return date.toLocaleDateString(locales[lang], {
    day: "numeric", month: lang === "kk" ? "long" : "short", year: "numeric"
  });
}

function esc(text) {
  return $("<div>").text(text).html();
}

const api = {
  destinations: () => destinations,
  hotels: () => hotels,
  posts: () => posts.map((post) => ({ ...post, ...post[lang] })),
  history: () => load("history", []),
  visit(id) {
    const list = api.history().filter((x) => x !== id);
    list.unshift(id);
    save("history", list.slice(0, 10));
  },
  favorites: () => load("favorites", []),
  toggleFavorite(id) {
    const list = api.favorites();
    const has = list.includes(id);
    save("favorites", has ? list.filter((x) => x !== id) : [...list, id]);
    return !has;
  }
};

function destCard(d) {
  const heart = api.favorites().includes(d.id) ? "bi-heart-fill" : "bi-heart";
  return `<div class="col-6 col-lg-3">
    <div class="dest">
      <img src="${d.image}" alt="${d[lang].name}, ${d[lang].country}" loading="lazy">
      <button type="button" class="dest-open" data-id="${d.id}" aria-label="${t("view")} — ${d[lang].name}"></button>
      <button class="heart" data-id="${d.id}" aria-label="${t("favorite")}"><i class="bi ${heart}"></i></button>
      <div class="dest-info"><b>${d[lang].name}</b><small>${d[lang].country} • ★ ${d.rating} • $${d.price}</small></div>
    </div></div>`;
}

function openModal(title, html) {
  $("#modalTitle").text(title);
  $("#modalBody").html(html);
  bootstrap.Modal.getOrCreateInstance("#appModal").show();
}

function toast(message) {
  const box = $(`<div class="toast-msg"></div>`).text(message).hide().appendTo("#toasts").fadeIn(200);
  setTimeout(() => box.fadeOut(300, () => box.remove()), 2500);
}

function drawLayout() {
  const page = $("body").data("page");
  const links = pages.map(([file, key]) =>
    `<li class="nav-item"><a class="nav-link ${key === page ? "active" : ""}" href="${file}"
      ${key === page ? 'aria-current="page"' : ""} data-i18n="${key}"></a></li>`).join("");
  $("#nav").html(`<nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <a class="navbar-brand" href="index.html"><i class="bi bi-airplane-fill"></i> Wanderly</a>
      <button type="button" class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu"
        aria-controls="menu" aria-expanded="false" data-i18n-aria="menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav me-auto">${links}</ul>
        <div class="d-flex align-items-center gap-2">
          <button id="theme" class="btn" data-i18n-aria="theme"><i class="bi bi-moon"></i></button>
          <select id="lang" class="form-select form-select-sm w-auto" data-i18n-aria="language">
            <option value="en">EN</option><option value="ru">RU</option><option value="kk">KK</option>
          </select>
          <button id="signBtn" class="btn btn-brand btn-sm"></button>
        </div>
      </div>
    </div>
  </nav>`);
  $("#footer").html(`<footer class="footer text-center py-4"><span data-i18n="footer"></span></footer>`);
  $("body").append(`
    <button id="toTop" class="btn" data-i18n-aria="top"><i class="bi bi-arrow-up"></i></button>
    <div id="toasts"></div>
    <div class="modal fade" id="appModal" tabindex="-1" aria-labelledby="modalTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered"><div class="modal-content">
        <div class="modal-header"><h3 class="modal-title h5" id="modalTitle"></h3><button class="btn-close" data-bs-dismiss="modal" data-i18n-aria="close"></button></div>
        <div class="modal-body" id="modalBody"></div>
      </div></div>
    </div>
    <div class="modal fade" id="signModal" tabindex="-1" aria-labelledby="signTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered"><div class="modal-content">
        <div class="modal-header"><h3 class="modal-title h5" id="signTitle" data-i18n="signin_title"></h3><button class="btn-close" data-bs-dismiss="modal" data-i18n-aria="close"></button></div>
        <div class="modal-body">
          <label for="signName" class="form-label" data-i18n="name"></label>
          <input id="signName" class="form-control mb-3">
          <button id="signSave" class="btn btn-brand" data-i18n="save"></button>
        </div>
      </div></div>
    </div>`);
}

function applyLanguage() {
  $("html").attr("lang", lang);
  $("[data-i18n]").each(function () {
    $(this).text(t($(this).data("i18n")));
  });
  $("[data-i18n-ph]").each(function () {
    $(this).attr("placeholder", t($(this).data("i18n-ph")));
  });
  $("[data-i18n-aria]").each(function () {
    $(this).attr("aria-label", t($(this).data("i18n-aria")));
  });
  const user = load("user", "");
  $("#signBtn").text(user ? `${t("hi")} ${user}` : t("signin"));
  if (typeof render === "function") render();
}

function applyTheme(dark) {
  $("html").attr("data-bs-theme", dark ? "dark" : "light");
  $("#theme i").attr("class", dark ? "bi bi-sun" : "bi bi-moon");
}

$(function () {
  drawLayout();
  applyTheme(load("dark", false));

  $("#lang").val(lang).on("change", function () {
    lang = $(this).val();
    localStorage.setItem("lang", lang);
    applyLanguage();
  });

  $("#theme").on("click", function () {
    const dark = $("html").attr("data-bs-theme") !== "dark";
    save("dark", dark);
    applyTheme(dark);
  });

  $("#signBtn").on("click", function () {
    $("#signName").val(load("user", ""));
    bootstrap.Modal.getOrCreateInstance("#signModal").show();
  });
  $("#signSave").on("click", function () {
    save("user", $("#signName").val().trim());
    bootstrap.Modal.getInstance("#signModal").hide();
    applyLanguage();
    toast(t("saved"));
  });

  $(document).on("click", ".heart", function (e) {
    e.stopPropagation();
    const on = api.toggleFavorite($(this).data("id"));
    $(this).find("i").toggleClass("bi-heart bi-heart-fill");
    toast(on ? t("saved") : t("removed"));
  });

  $(document).on("click", ".dest-open", function () {
    const d = api.destinations().find((x) => x.id === $(this).data("id"));
    const button = this;
    $("#appModal").one("hidden.bs.modal", () => button.focus());
    openModal(`${d[lang].name}, ${d[lang].country}`, `
      <img class="w-100 rounded mb-3" src="${d.image}" alt="${d[lang].name}">
      <p>${d[lang].text}</p>
      <p><b>${t("from")} $${d.price}</b> • ★ ${d.rating}</p>
      <a href="index.html" id="planHere" class="btn btn-brand" data-id="${d.id}">${t("plan_here")}</a>`);
  });
  $(document).on("click", "#planHere", function () {
    save("picked", $(this).data("id"));
  });

  $(window).on("scroll", function () {
    $("#toTop").toggle($(this).scrollTop() > 300);
  });
  $("#toTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  applyLanguage();
});
