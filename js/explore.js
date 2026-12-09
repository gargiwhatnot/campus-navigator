document.addEventListener("DOMContentLoaded", () => {

    const floorButtons = document.querySelectorAll(".floor-card");
    const floorPanels = document.querySelectorAll(".floor-panel");

    const previousButton = document.getElementById("previous-floor");
    const nextButton = document.getElementById("next-floor");
    const floorCounter = document.getElementById("floor-counter");

    const floors = [
        "basement",
        "first",
        "second",
        "third",
        "fourth"
    ];

    let currentFloor = "first";


    // =====================================
    // FLOOR SWITCHING
    // =====================================

    function showFloor(floorName) {

        currentFloor = floorName;

        floorButtons.forEach((button) => {

            const isActive = button.dataset.floor === floorName;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);

        });

        floorPanels.forEach((panel) => {

            const isActive =
                panel.dataset.floorPanel === floorName;

            panel.classList.toggle("active", isActive);

        });

        const floorIndex = floors.indexOf(floorName);

        floorCounter.textContent =
            `FLOOR ${String(floorIndex + 1).padStart(2, "0")} / 05`;

        previousButton.disabled = floorIndex === 0;
        nextButton.disabled = floorIndex === floors.length - 1;

        // Recalculate map size after the panel becomes visible
        requestAnimationFrame(() => {
            const activePanel = document.querySelector(
                `[data-floor-panel="${floorName}"]`
            );

            if (activePanel) {
                activePanel.querySelectorAll("[data-map-viewer]").forEach(
                    fitMap
                );
            }
        });

    }


    floorButtons.forEach((button) => {

        button.addEventListener("click", () => {
            showFloor(button.dataset.floor);
        });

    });


    previousButton.addEventListener("click", () => {

        const index = floors.indexOf(currentFloor);

        if (index > 0) {
            showFloor(floors[index - 1]);
        }

    });


    nextButton.addEventListener("click", () => {

        const index = floors.indexOf(currentFloor);

        if (index < floors.length - 1) {
            showFloor(floors[index + 1]);
        }

    });



    // =====================================
    // MAP FITTING, ZOOM AND DRAG
    // =====================================

    const mapViewers = document.querySelectorAll("[data-map-viewer]");

    const mapStates = new Map();


    mapViewers.forEach((viewer) => {

        const image = viewer.querySelector(".floor-map-image");
        const viewport = viewer.querySelector(".map-viewport");

        const zoomIn = viewer.querySelector("[data-zoom-in]");
        const zoomOut = viewer.querySelector("[data-zoom-out]");
        const zoomReset = viewer.querySelector("[data-zoom-reset]");

        const state = {
            zoom: 1,
            baseWidth: 0
        };

        mapStates.set(viewer, state);


        // Calculate the correct initial size for each SVG
        function fitMap() {

            if (!image.naturalWidth || !image.naturalHeight) return;

            const style = getComputedStyle(viewport);

            const availableWidth =
                viewport.clientWidth -
                parseFloat(style.paddingLeft) -
                parseFloat(style.paddingRight);

            const availableHeight =
                viewport.clientHeight -
                parseFloat(style.paddingTop) -
                parseFloat(style.paddingBottom);

            const aspectRatio =
                image.naturalWidth / image.naturalHeight;

            const fittedWidth = Math.min(
                availableWidth,
                availableHeight * aspectRatio
            );

            state.baseWidth = fittedWidth;
            state.zoom = 1;

            updateZoom();

            viewport.scrollLeft = 0;
            viewport.scrollTop = 0;

        }


        // Apply zoom
        function updateZoom() {

            if (!state.baseWidth) return;

            image.style.width =
                `${state.baseWidth * state.zoom}px`;

        }


        // Zoom buttons
        zoomIn.addEventListener("click", () => {

            state.zoom = Math.min(3, state.zoom + 0.25);

            updateZoom();

        });


        zoomOut.addEventListener("click", () => {

            state.zoom = Math.max(1, state.zoom - 0.25);

            updateZoom();

        });


        zoomReset.addEventListener("click", () => {

            state.zoom = 1;

            updateZoom();

            viewport.scrollTo({
                left: 0,
                top: 0,
                behavior: "smooth"
            });

        });


        // =====================================
        // GRAB AND DRAG
        // =====================================

        let isDragging = false;

        let startX = 0;
        let startY = 0;

        let scrollLeft = 0;
        let scrollTop = 0;


        viewport.addEventListener("pointerdown", (event) => {

            if (event.button !== 0) return;
            if (state.zoom <= 1) return;

            isDragging = true;

            startX = event.clientX;
            startY = event.clientY;

            scrollLeft = viewport.scrollLeft;
            scrollTop = viewport.scrollTop;

            viewport.classList.add("grabbing");

            viewport.setPointerCapture(event.pointerId);

        });


        viewport.addEventListener("pointermove", (event) => {

            if (!isDragging) return;

            const deltaX = event.clientX - startX;
            const deltaY = event.clientY - startY;

            viewport.scrollLeft = scrollLeft - deltaX;
            viewport.scrollTop = scrollTop - deltaY;

        });


        function stopDragging() {

            isDragging = false;

            viewport.classList.remove("grabbing");

        }


        viewport.addEventListener("pointerup", stopDragging);
        viewport.addEventListener("pointercancel", stopDragging);
        viewport.addEventListener("lostpointercapture", stopDragging);


        // Prevent browser from dragging the SVG image itself
        image.draggable = false;


        // Fit map when image loads
        if (image.complete && image.naturalWidth) {
            fitMap();
        } else {
            image.addEventListener("load", fitMap);
        }

    });



    // =====================================
    // WINDOW RESIZE
    // =====================================

    window.addEventListener("resize", () => {

        requestAnimationFrame(() => {

            mapViewers.forEach((viewer) => {

                const panel = viewer.closest(".floor-panel");

                if (panel && panel.classList.contains("active")) {
                    fitMapForViewer(viewer);
                }

            });

        });

    });


    function fitMapForViewer(viewer) {

        const image = viewer.querySelector(".floor-map-image");

        if (!image.complete || !image.naturalWidth) return;

        const state = mapStates.get(viewer);

        const viewport = viewer.querySelector(".map-viewport");

        const style = getComputedStyle(viewport);

        const availableWidth =
            viewport.clientWidth -
            parseFloat(style.paddingLeft) -
            parseFloat(style.paddingRight);

        const availableHeight =
            viewport.clientHeight -
            parseFloat(style.paddingTop) -
            parseFloat(style.paddingBottom);

        const aspectRatio =
            image.naturalWidth / image.naturalHeight;

        state.baseWidth = Math.min(
            availableWidth,
            availableHeight * aspectRatio
        );

        state.zoom = 1;

        image.style.width = `${state.baseWidth}px`;

        viewport.scrollLeft = 0;
        viewport.scrollTop = 0;

    }


    // =====================================
    // INITIALIZE
    // =====================================

    showFloor(currentFloor);

});