document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll(".menu-tab");
  const boards = document.querySelectorAll(".menu-board");
  const menuButtons = document.querySelectorAll(".view-menu-btn");

  function showMenu(menuName) {

    tabs.forEach((tab) => {
      tab.classList.toggle(
        "active",
        tab.dataset.menu === menuName
      );
    });

    boards.forEach((board) => {
      board.classList.toggle(
        "active",
        board.dataset.board === menuName
      );
    });

  }

  // Menu selector buttons
  tabs.forEach((tab) => {

    tab.addEventListener("click", () => {
      showMenu(tab.dataset.menu);
    });

  });

  // View Menu buttons on the six outlet cards
  menuButtons.forEach((button) => {

    button.addEventListener("click", () => {

      showMenu(button.dataset.menu);

      document.querySelector("#menu-explorer").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

});