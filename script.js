const modal = document.getElementById("modal");

const modalTitle =
    document.getElementById("modalTitle");

const modalText =
    document.getElementById("modalText");

const modalIcon =
    document.getElementById("modalIcon");


const districts = {

    "Health Hub": {
        icon: "✚",
        text:
            "Your wellness district. Explore health goals, daily habits and personal wellness tools."
    },

    "Learning Hub": {
        icon: "⌘",
        text:
            "Build your next skill with structured learning paths and progress tracking."
    },

    "Career Center": {
        icon: "◈",
        text:
            "Organize your career journey, explore opportunities and prepare for your next role."
    },

    "Finance District": {
        icon: "$",
        text:
            "Understand your money with simple budgets, saving goals and spending insights."
    },

    "Eco District": {
        icon: "♧",
        text:
            "Complete green challenges and help increase your city's sustainability score."
    },

    "Creative Studio": {
        icon: "✦",
        text:
            "A space for ideas, design experiments and creative inspiration."
    }

};


/* OPEN DISTRICT */

document
.querySelectorAll(".open-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        const name =
            button.dataset.district;

        modalIcon.textContent =
            districts[name].icon;

        modalTitle.textContent =
            name;

        modalText.textContent =
            districts[name].text;

        modal.classList.add("show");

    });

});


/* CLOSE MODAL */

document
.getElementById("closeModal")
.addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


/* EXPLORE */

document
.getElementById("exploreBtn")
.addEventListener("click", () => {

    document
        .getElementById("city")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* TOUR */

document
.getElementById("tourBtn")
.addEventListener("click", () => {

    alert(
        "Welcome to FutureCity! 💙\n\n" +
        "Explore the districts, open their dashboards " +
        "and complete the City Challenge."
    );

});


/* DARK / LIGHT */

const themeBtn =
    document.getElementById("themeBtn");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const light =
        document.body.classList.contains("light");

    localStorage.setItem(
        "futureCityTheme",
        light ? "light" : "dark"
    );

    themeBtn.textContent =
        light ? "☀️" : "☾";

});


/* LOAD THEME */

if (
    localStorage.getItem(
        "futureCityTheme"
    ) === "light"
) {

    document.body.classList.add("light");

    themeBtn.textContent = "☀️";
}


/* SEARCH */

document
.getElementById("searchInput")
.addEventListener("input", event => {

    const value =
        event.target.value
        .toLowerCase()
        .trim();

    document
    .querySelectorAll(".district-card")
    .forEach(card => {

        const name =
            card.dataset.name;

        if (name.includes(value)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


/* ECO SYSTEM */

let points =
    Number(
        localStorage.getItem(
            "futureCityPoints"
        ) || 0
    );


let eco =
    Number(
        localStorage.getItem(
            "futureCityEco"
        ) || 72
    );


let challengeDone =
    localStorage.getItem(
        "futureCityChallenge"
    ) === "done";


const ecoValue =
    document.getElementById("ecoValue");


const levelValue =
    document.getElementById("levelValue");


const challengeButton =
    document.getElementById(
        "completeChallenge"
    );


function updateProgress() {

    ecoValue.textContent =
        eco + "%";
        const level =
        Math.min(
            20,
            8 + Math.floor(points / 100)
        );


    levelValue.textContent =
        "Level " + level;


    if (challengeDone) {

        challengeButton.textContent =
            "Completed ✓";

        challengeButton.disabled =
            true;

    }

}


updateProgress();


/* COMPLETE CHALLENGE */

challengeButton
.addEventListener("click", () => {

    if (challengeDone) return;


    points += 25;

    eco =
        Math.min(
            100,
            eco + 3
        );


    challengeDone = true;


    localStorage.setItem(
        "futureCityPoints",
        points
    );


    localStorage.setItem(
        "futureCityEco",
        eco
    );


    localStorage.setItem(
        "futureCityChallenge",
        "done"
    );


    updateProgress();


    alert(
        "Amazing! 🌱\n\n" +
        "You earned +25 Eco Points!"
    );

});