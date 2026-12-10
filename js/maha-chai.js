
document.addEventListener("DOMContentLoaded", () => {

  const mahaBoard = document.querySelector('[data-board="maha"]');

  if (!mahaBoard) return;

  const tabs = mahaBoard.querySelectorAll(
    "[data-maha-category]"
  );

  const panels = mahaBoard.querySelectorAll(
    "[data-maha-panel]"
  );

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      const category = tab.dataset.mahaCategory;

      tabs.forEach(button => {
        button.classList.remove("active");
      });

      panels.forEach(panel => {
        panel.classList.remove("active");
      });

      tab.classList.add("active");

      const selectedPanel = mahaBoard.querySelector(
        `[data-maha-panel="${category}"]`
      );

      if (selectedPanel) {
        selectedPanel.classList.add("active");
      }

    });

  });

});
