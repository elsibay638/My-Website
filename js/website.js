let name = " Hello,I'am Youssef Elsibay👋";
let indexName = 1;

let writeName = setInterval(function () {
  document.querySelector("h1.name").textContent = name.slice(0, indexName);
  indexName++;

  if (indexName > name.length) {
    clearInterval(writeName);
  }
}, 100);

// كتابة الموقع بشكل متكرر
let site = "My Website..";
let indexSite = 1;

let writeSite = setInterval(function () {
  document.querySelector("a.navbar-brand").textContent = site.slice(
    0,
    indexSite
  );
  indexSite++;

  if (indexSite > site.length) {
    indexSite = 1; // يبدأ من الأول تاني
  }
}, 200);
