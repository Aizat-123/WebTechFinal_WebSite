const blogCopy = {
  en: {
    intro: "Practical guides for planning a trip, from packing to tracking expenses.",
    read: "Read guide",
    topics: ["Packing", "Flights", "Food", "Seasons", "Outdoors", "Budget"],
    details: [
      "Before you leave, check the forecast and your baggage allowance. Keep your ID, tickets, medication and a spare layer in your carry-on.",
      "Compare the full fare with baggage included. Check the cost of getting to each airport and leave enough time between connections.",
      "Try the dishes in different neighborhoods: have breakfast near your accommodation, then look for a fish sandwich by the waterfront and stop at a pastry shop.",
      "Pick the experience you want first. Check regional blossom or foliage forecasts, then compare accommodation prices across a few dates.",
      "For a short outing, start with Kok Tobe. For a mountain trip, check weather and access before setting off, and bring water, layers and an offline map.",
      "List fixed costs first, then divide the remaining money by the number of days. Record expenses in the budget tracker to see how much is left."
    ]
  },
  ru: {
    intro: "Практические советы для путешествий: от сборов до учёта расходов.",
    read: "Читать статью",
    topics: ["Сборы", "Перелёты", "Еда", "Сезоны", "Природа", "Бюджет"],
    details: [
      "Перед выездом проверьте прогноз погоды и нормы багажа. Документы, билеты, лекарства и запасной слой одежды положите в ручную кладь.",
      "Сравнивайте итоговую цену с багажом. Учтите стоимость дороги до аэропорта и оставьте запас времени на пересадку.",
      "Попробуйте эти блюда в разных районах: позавтракайте рядом с отелем, найдите рыбный сэндвич у набережной и загляните в кондитерскую.",
      "Сначала решите, что хотите увидеть. Проверьте прогноз цветения или осенней листвы в выбранном регионе и сравните цены на жильё на разные даты.",
      "Для короткой прогулки подойдёт Кок-Тобе. Перед выездом в горы проверьте погоду и доступ к маршруту, возьмите воду, тёплую одежду и офлайн-карту.",
      "Сначала запишите обязательные расходы, затем разделите остаток на число дней. Вносите траты в калькулятор бюджета, чтобы видеть, сколько денег осталось."
    ]
  },
  kk: {
    intro: "Сапарға жиналудан бастап шығынды есептеуге дейінгі пайдалы кеңестер.",
    read: "Мақаланы оқу",
    topics: ["Жолға жиналу", "Әуе билеттері", "Тағам", "Маусым", "Табиғат", "Бюджет"],
    details: [
      "Жолға шығар алдында ауа райы болжамын және багаж талаптарын тексеріңіз. Құжаттарды, билеттерді, дәрі-дәрмекті және қосымша жылы киімді қол жүгіне салыңыз.",
      "Багаж құны қосылған соңғы бағаны салыстырыңыз. Әуежайға жету шығынын есептеп, келесі рейске ауысуға жеткілікті уақыт қалдырыңыз.",
      "Тағамдарды әр ауданда татып көріңіз: қонақүй маңында таңғы ас ішіңіз, жағалаудан балық сэндвичін іздеңіз, соңынан тәтті тағамдар дүкеніне кіріңіз.",
      "Алдымен не көргіңіз келетінін шешіңіз. Таңдаған өңірде сакураның гүлдеу немесе жапырақтардың түсі өзгеру мерзімін қарап, әр күндегі тұрғын үй бағасын салыстырыңыз.",
      "Қысқа серуенге Көктөбе қолайлы. Тауға шығар алдында ауа райын және бағыттың ашық екенін тексеріңіз. Су, жылы киім және офлайн карта алыңыз.",
      "Алдымен міндетті шығындарды жазыңыз, содан кейін қалған ақшаны сапар күндеріне бөліңіз. Қанша қаражат қалғанын білу үшін шығындарды бюджет құралына енгізіңіз."
    ]
  }
};

function render() {
  const copy = blogCopy[lang];
  $("#blogIntro").text(copy.intro);
  $("#posts").html(api.posts().map((post) => `<div class="col-md-6 col-lg-4">
    <article class="card blog-card h-100">
      <img class="blog-cover" src="${post.image}" alt="" loading="lazy">
      <div class="card-body d-flex flex-column gap-2">
        <p class="small text-body-secondary mb-0">
          ${copy.topics[post.id - 1]} · <time datetime="${post.date}">${fmtDate(post.date)}</time>
        </p>
        <h2 class="h5 mb-0">${post.title}</h2>
        <p class="mb-2">${post.text}</p>
        <button type="button" class="btn btn-outline-secondary align-self-start mt-auto read-post"
          data-id="${post.id}">${copy.read}<span class="visually-hidden"> — ${post.title}</span></button>
      </div>
    </article>
  </div>`).join(""));
}

$(function () {
  $(document).on("click", ".read-post", function () {
    const button = this;
    const post = api.posts().find((item) => item.id === $(button).data("id"));
    $("#appModal").one("hidden.bs.modal", () => button.focus());
    openModal(post.title, `
      <img class="blog-cover rounded mb-3" src="${post.image}" alt="">
      <p>${post.text}</p>
      <p class="mb-0">${blogCopy[lang].details[post.id - 1]}</p>`);
  });
});
