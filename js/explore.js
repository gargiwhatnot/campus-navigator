document.addEventListener("DOMContentLoaded", () => {

    const floorButtons = document.querySelectorAll(".floor-card");

    const floorPanels = document.querySelectorAll(".floor-panel");

    const previousButton = document.getElementById("previous-floor");

    const nextButton = document.getElementById("next-floor");

    const floorCounter = document.getElementById("floor-counter");


    // Floor order

    const floors = [
        "basement",
        "first",
        "second",
        "third",
        "fourth"
    ];


    // Initial selected floor

    let currentFloor = "first";


    // Display selected floor

    function showFloor(floorName) {

        currentFloor = floorName;


        // Update floor buttons

        floorButtons.forEach((button) => {

            const isActive = button.dataset.floor === floorName;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", isActive);

        });


        // Display selected floor panel

        floorPanels.forEach((panel) => {

            const isActive = panel.dataset.floorPanel === floorName;

            panel.classList.toggle("active", isActive);

        });


        // Update floor counter

        const floorIndex = floors.indexOf(floorName);

        floorCounter.textContent =
            `FLOOR ${String(floorIndex + 1).padStart(2, "0")} / 05`;


        // Previous button

        previousButton.disabled = floorIndex === 0;


        // Next button

        nextButton.disabled = floorIndex === floors.length - 1;

    }


    // Floor selector buttons
floorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showFloor(button.dataset.floor);
    });
});


    // Previous floor

    previousButton.addEventListener("click", () => {

        const currentIndex = floors.indexOf(currentFloor);

        if (currentIndex > 0) {

            showFloor(floors[currentIndex - 1]);

        }

    });


    // Next floor

    nextButton.addEventListener("click", () => {

        const currentIndex = floors.indexOf(currentFloor);

        if (currentIndex < floors.length - 1) {

            showFloor(floors[currentIndex + 1]);

        }

    });


    // Initialize

    showFloor(currentFloor);

});