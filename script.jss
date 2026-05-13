for (let i = 0; i < 20; i++) {

  const flower = document.createElement("div");

  flower.classList.add("flowers");

  flower.innerHTML = "🌼";

  flower.style.left = Math.random() * 100 + "vw";

  flower.style.fontSize =
    (1 + Math.random() * 2) + "rem";

  flower.style.animationDuration =
    (3 + Math.random() * 5) + "s";

  document.body.appendChild(flower);
}