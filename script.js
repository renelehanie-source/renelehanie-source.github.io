const btn = document.querySelector("#spin-btn");

btn.addEventListener("click", function () {
    btn.classList.add("spin");
});

btn.addEventListener("animationend", function () {
    btn.classList.remove("spin");
});