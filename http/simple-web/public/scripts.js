alert("boom successfull");


const text = document.getElementById("flippable");

text.addEventListener("mouseenter", () => {
    text.classList.add("flip", "hovered");
});

text.addEventListener("mouseleave", () => {
    text.classList.remove("hovered");
});