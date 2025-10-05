const toggleContainer = document.querySelector(".toggle-container");
const backgroundLight = document.querySelector(".background-light");
const backgroundDark = document.querySelector(".background-dark");

const dayElements = document.querySelector(".day-elements")
const nightElements = document.querySelector(".night-elements")

const galo_curto = document.getElementById("galo_curto")
const grilo_curto = document.getElementById("grilo_curto")

function createElements(container, className, count, symbol) {
    container.innerHTML = "";
    for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.classList.add(className);
        el.textContent = symbol;
        el.style.left = Math.random() * 90 + "%";
        el.style.top = Math.random() * 90 + "%";
        container.appendChild(el);
    }
}

toggleContainer.addEventListener("click", () => {
    toggleContainer.classList.toggle("dark");

    if (toggleContainer.classList.contains("dark")) {

        backgroundLight.style.display = "none";
        backgroundDark.style.display = "block";


        createElements(dayElements, "cloud", 4, "☁️");
        
        galo_curto.pause();
        grilo_curto.pause()
        grilo_curto.currentTime = 0;
        grilo_curto.play();

    } else {

        backgroundLight.style.display = "block";
        backgroundDark.style.display = "none";

        createElements(nightElements, "star", 15, "")

        grilo_curto.pause();
        galo_curto.pause()
        galo_curto.currentTime = 0;
        galo_curto.play();
    }

});
