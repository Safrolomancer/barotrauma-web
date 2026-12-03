// Home: typing effect
let text =
    "Barotrauma is a cooperative survival game where players travel in a submarine under the frozen ocean of Jupiter's moon Europa. In the game, you need to work as a team, control different systems in the submarine, repair damage, and survive dangerous sea creatures and other threats. The game is known for its tense atmosphere, teamwork, and unexpected situations.";
let index = 0;
let speed = 30;
let typeEffect = document.querySelector("#typeEffect");

const typeText = () => {
    if (typeEffect && index < text.length) {
        typeEffect.textContent += text[index];
        index++;
        setTimeout(typeText, speed);
    }
};

typeText();

// Home: reactor check
let reactorButton = document.querySelector("#reactorButton");
let reactorStatus = document.querySelector("#reactorStatus");
let reactorBar = document.querySelector("#reactorBar");

// This script is shared across pages, so initialize features only where their elements exist.
if (reactorButton && reactorStatus && reactorBar) {
    reactorButton.addEventListener("click", () => {
        let reactorPower = Math.floor(Math.random() * 46) + 55;

        reactorBar.style.width = reactorPower + "%";

        if (reactorPower >= 85) {
            reactorStatus.textContent = "Stable output: " + reactorPower + "%. Engines are ready.";
        } else if (reactorPower >= 70) {
            reactorStatus.textContent =
                "Acceptable output: " + reactorPower + "%. Keep checking the fuel rods.";
        } else {
            reactorStatus.textContent = "Unstable output: " + reactorPower + "%. Engineer required.";
        }
    });
}

// Home: warning accordion
// Accordion reference: https://itchief.ru/javascript/accordion

let show = document.querySelector("#showButton");
let hide = document.querySelector("#hideButton");
let textWarning = document.querySelector("#textWarning");

if (show && hide && textWarning) {
    show.addEventListener("click", () => {
        textWarning.classList.add("open");
    });

    hide.addEventListener("click", () => {
        textWarning.classList.remove("open");
    });
}

// Home: crew cards
const crew = [
    {
        nickname: "ChiWaWa",
        role: "Medic-Clown",
        image: "assets/images/crew-chiwawa-medic-clown.png",
        info: "A quack doctor who starts crying when he runs out of morphine. He only treats patients when he's in the mood."
    },

    {
        nickname: "Safrolomancer",
        role: "Coalition Admiral",
        image: "assets/images/crew-safrolomancer-admiral.png",
        info: "The team captain is mentally unstable. He starts to panic when he doesn't have a firearm with him."
    },

    {
        nickname: "Registem",
        role: "Veteran Coalition Mechanic",
        image: "assets/images/crew-registem-mechanic.png",
        info: "A mechanic who serves as a dispatcher, medic, captain, engineer, security officer, pharmacist, electrician, prisoner, and assistant. Earns 4 credits for missions worth 9,000 credits"
    }
];

let crewTemplate = document.querySelector("#tookWeek6");
let crewOutput = document.querySelector("#crewoutput");

if (crewTemplate && crewOutput && window.Handlebars) {
    const source = crewTemplate.innerHTML;
    const template = Handlebars.compile(source);
    const act = template(crew);

    crewOutput.innerHTML = act;
}

// Info: submarine data board
let submarines = [
    {
        id: 1,
        name: "Dugong",
        subClass: "Scout",
        tier: 1,
        crew: 4,
        danger: 4,
        note: "Small starter submarine. It is simple, but crew must repair fast."
    },

    {
        id: 2,
        name: "Barsuk",
        subClass: "Attack",
        tier: 1,
        crew: 5,
        danger: 6,
        note: "Cheap attack submarine. Good if captain accepts chaos."
    },

    {
        id: 3,
        name: "Humpback",
        subClass: "Attack",
        tier: 2,
        crew: 6,
        danger: 7,
        note: "Balanced submarine with stronger fight mood and good team pressure."
    },

    {
        id: 4,
        name: "Orca",
        subClass: "Scout",
        tier: 2,
        crew: 5,
        danger: 5,
        note: "Fast scout submarine. Useful when crew wants movement more than armor."
    },

    {
        id: 5,
        name: "Camel",
        subClass: "Transport",
        tier: 2,
        crew: 7,
        danger: 6,
        note: "Transport submarine. Has space for cargo and for losing your friends."
    }
];

// Keep a copy of the starting data for Reset Data.
let firstSubmarineArray = submarines.slice();

// SETU Website Development 2, Week 9 objects practical:
// https://tutors.dev/lab/setu-website-development-2/topic-09-JavaScript-9/book-01-Objects

let submarineTemplate = document.querySelector("#submarineTemplate");
let submarineOutput = document.querySelector("#submarineOutput");
let submarineForm = document.querySelector("#submarineForm");
let submarineSearch = document.querySelector("#submarineSearch");
let submarineSort = document.querySelector("#submarineSort");
let resetSubmarineData = document.querySelector("#resetSubmarineData");
let totalSubmarines = document.querySelector("#totalSubmarines");
let averageDanger = document.querySelector("#averageDanger");
let averageCrew = document.querySelector("#averageCrew");
let mostDangerousSubmarine = document.querySelector("#mostDangerousSubmarine");

if (submarineTemplate && submarineOutput && window.Handlebars) {
    const submarineSource = submarineTemplate.innerHTML;
    const submarineCardTemplate = Handlebars.compile(submarineSource);

    const submarineStorageKey = "barotraumaSubmarines";

    const saveSubmarines = () => {
        if (window.localStorage) {
            // Week 10 lab: persist the array as JSON in LocalStorage.
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
            window.localStorage.setItem(submarineStorageKey, JSON.stringify(submarines));
        }
    };

    const loadSubmarines = () => {
        if (window.localStorage) {
            let savedSubmarines = window.localStorage.getItem(submarineStorageKey);

            if (savedSubmarines) {
                submarines = JSON.parse(savedSubmarines);
            }
        }
    };

    const updateSubmarineStats = () => {
        if (totalSubmarines && averageDanger && averageCrew && mostDangerousSubmarine) {
            if (submarines.length === 0) {
                totalSubmarines.textContent = "0";
                averageDanger.textContent = "0";
                averageCrew.textContent = "0";
                mostDangerousSubmarine.textContent = "None";
                return;
            }

            let dangerTotal = 0;
            let crewTotal = 0;
            let mostDangerous = submarines[0];

            submarines.forEach((submarine) => {
                dangerTotal += submarine.danger;
                crewTotal += submarine.crew;

                if (submarine.danger > mostDangerous.danger) {
                    mostDangerous = submarine;
                }
            });

            totalSubmarines.textContent = submarines.length;
            // Display both averages with one decimal place.
            averageDanger.textContent = (dangerTotal / submarines.length).toFixed(1);
            averageCrew.textContent = (crewTotal / submarines.length).toFixed(1);
            mostDangerousSubmarine.textContent = mostDangerous.name + " (" + mostDangerous.danger + "/10)";
        }
    };

    // Render the visible cards and update statistics for the full dataset.
    const renderSubmarines = () => {
        let searchText = "";
        let sortValue = "nameAsc";

        if (submarineSearch) {
            searchText = submarineSearch.value.trim().toLowerCase();
        }

        if (submarineSort) {
            sortValue = submarineSort.value;
        }

        // Filter into a copy so sorting leaves the stored array in its original order.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
        let visibleSubmarines = submarines.filter((submarine) => {
            let nameText = submarine.name.toLowerCase();
            let classText = submarine.subClass.toLowerCase();

            return nameText.includes(searchText) || classText.includes(searchText);
        });

        visibleSubmarines.sort((firstSubmarine, secondSubmarine) => {
            if (sortValue === "nameAsc") {
                return firstSubmarine.name.localeCompare(secondSubmarine.name);
            } else if (sortValue === "nameDesc") {
                return secondSubmarine.name.localeCompare(firstSubmarine.name);
            } else if (sortValue === "crewAsc") {
                return firstSubmarine.crew - secondSubmarine.crew;
            } else {
                return secondSubmarine.crew - firstSubmarine.crew;
            }
        });

        const submarineCards = submarineCardTemplate({
            submarines: visibleSubmarines,
            hasSubmarines: visibleSubmarines.length > 0
        });

        submarineOutput.innerHTML = submarineCards;
        updateSubmarineStats();
    };

    if (submarineForm) {
        submarineForm.addEventListener("submit", (event) => {
            event.preventDefault();
            // https://www.w3schools.com/Jsref/event_preventdefault.asp

            let newSubmarine = {
                id: Date.now(),
                name: document.querySelector("#subName").value.trim(),
                subClass: document.querySelector("#subClass").value.trim(),
                tier: Number(document.querySelector("#subTier").value),
                crew: Number(document.querySelector("#subCrew").value),
                danger: Number(document.querySelector("#subDanger").value),
                note: document.querySelector("#subNote").value.trim()
            };

            submarines.push(newSubmarine);
            submarineForm.reset();
            saveSubmarines();
            renderSubmarines();
        });
    }

    if (resetSubmarineData) {
        resetSubmarineData.addEventListener("click", () => {
            submarines = firstSubmarineArray.slice();

            if (submarineSearch) {
                submarineSearch.value = "";
            }

            if (submarineSort) {
                submarineSort.value = "nameAsc";
            }

            saveSubmarines();
            renderSubmarines();
        });
    }

    // Delegate clicks to the output container because Handlebars recreates the buttons on each render.
    submarineOutput.addEventListener("click", (event) => {
        if (event.target.classList.contains("deleteSubmarineButton")) {
            let idToDelete = Number(event.target.dataset.id);
            // Delete by ID because submarine names can repeat.

            submarines = submarines.filter((submarine) => {
                return submarine.id !== idToDelete;
            });
            saveSubmarines();
            renderSubmarines();
        }
    });

    if (submarineSearch) {
        submarineSearch.addEventListener("input", renderSubmarines);
    }

    if (submarineSort) {
        submarineSort.addEventListener("change", renderSubmarines);
    }

    loadSubmarines();
    renderSubmarines();
}
// DOM and storage references:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
// https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

// About: captain comments and photo carousel
let projectComments = [
    {
        id: 1,
        nickname: "Safrolomancer",
        rating: "Risky",
        date: "2026-05-06",
        text: "This project is mostly about submarines, data and small JS systems."
    },

    {
        id: 2,
        nickname: "Registem",
        rating: "Safe",
        date: "2026-05-06",
        text: "The data page can add, delete, filter, sort and save submarine cards."
    }
];

let commentTemplate = document.querySelector("#commentTemplate");
let commentOutput = document.querySelector("#commentOutput");
let commentForm = document.querySelector("#commentForm");
let commentName = document.querySelector("#commentName");
let commentRating = document.querySelector("#commentRating");
let commentText = document.querySelector("#commentText");
let carouselImage = document.querySelector("#carouselImage");
let carouselCounter = document.querySelector("#carouselCounter");
let previousPhoto = document.querySelector("#previousPhoto");
let nextPhoto = document.querySelector("#nextPhoto");

// AOS provides scroll animations on all pages and fulfills the assignment's plugin requirement.

// https://michalsnik.github.io/aos/
if (window.AOS) {
    // The local interactions still initialize if the AOS script is unavailable.
    window.AOS.init({
        duration: 500,
        once: true
    });
}

if (carouselImage && carouselCounter && previousPhoto && nextPhoto) {
    let carouselPhotos = [
        {
            number: 1,
            src: "assets/images/submarine-compartment-hud.png",
            alt: "Submarine compartment with the gameplay interface visible"
        },
        {
            number: 2,
            src: "assets/images/navigation-sonar.avif",
            alt: "Submarine navigation sonar and controls"
        },
        {
            number: 3,
            src: "assets/images/multi-deck-submarine.jpg",
            alt: "Cross-section of a multi-deck submarine"
        },
        {
            number: 4,
            src: "assets/images/submarine-garden.avif",
            alt: "Plants growing inside a submarine compartment"
        },
        {
            number: 5,
            src: "assets/images/submarine-corridor.webp",
            alt: "Crew member standing in a submarine corridor"
        },
        {
            number: 6,
            src: "assets/images/equipment-lockers.avif",
            alt: "Crew member beside yellow equipment lockers"
        },
        {
            number: 7,
            src: "assets/images/divers-in-ice-cavern.jpg",
            alt: "Divers in a dark ice cavern"
        },
        {
            number: 8,
            src: "assets/images/captain-with-display.png",
            alt: "Captain holding a display in front of a wall of photos"
        },
        {
            number: 9,
            src: "assets/images/submarine-locker-room.jpeg",
            alt: "Crew in a submarine compartment with red and green lockers"
        }
    ];

    let currentPhotoIndex = 0;

    const renderCarouselPhoto = () => {
        let currentPhoto = carouselPhotos[currentPhotoIndex];

        carouselImage.src = currentPhoto.src;
        carouselImage.alt = currentPhoto.alt;
        carouselCounter.textContent = "Photo " + currentPhoto.number + " / " + carouselPhotos.length;
    };

    previousPhoto.addEventListener("click", () => {
        currentPhotoIndex--;

        if (currentPhotoIndex < 0) {
            currentPhotoIndex = carouselPhotos.length - 1;
        }

        renderCarouselPhoto();
    });

    nextPhoto.addEventListener("click", () => {
        currentPhotoIndex++;

        if (currentPhotoIndex >= carouselPhotos.length) {
            currentPhotoIndex = 0;
        }

        renderCarouselPhoto();
    });

    renderCarouselPhoto();
}

if (commentTemplate && commentOutput && window.Handlebars) {
    const commentSource = commentTemplate.innerHTML;
    const commentCardTemplate = Handlebars.compile(commentSource);

    const renderComments = () => {
        const commentCards = commentCardTemplate({
            comments: projectComments,
            hasComments: projectComments.length > 0
        });

        commentOutput.innerHTML = commentCards;
    };

    if (commentForm && commentName && commentRating && commentText) {
        commentForm.addEventListener("submit", (event) => {
            event.preventDefault();

            let newComment = {
                id: Date.now(),
                nickname: commentName.value.trim(),
                rating: commentRating.value,
                date: new Date().toLocaleDateString("en-IE"),
                text: commentText.value.trim()
            };

            projectComments.unshift(newComment);
            commentForm.reset();
            renderComments();
        });
    }

    renderComments();
}
