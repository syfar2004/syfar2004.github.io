const owner = document.querySelector(".owner");

window.addEventListener("scroll",handleScroll);

function handleScroll() {
    if (window.scrollY > 10) {
        owner.classList.add("turned");
        window.removeEventListener("scroll",handleScroll);
    }
}