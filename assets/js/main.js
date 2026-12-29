const owner = document.querySelector(".owner");
const room = document.querySelector(".room");

window.addEventListener("scroll",handleScroll);

function handleScroll() {
    if (window.scrollY > 10) {
        owner.classList.add("turned");
        room.classList.add("turned");
        window.removeEventListener("scroll",handleScroll)
    }
}