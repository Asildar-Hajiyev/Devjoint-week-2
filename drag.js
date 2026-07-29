(() => {
  let draggedTaskId = null;

  window.attachDragEvents = (card, taskId) => {
    card.addEventListener("dragstart", () => {
      draggedTaskId = taskId;
      card.classList.add("dragging");
    });

    card.addEventListener("dragend", () => {
      draggedTaskId = null;
      card.classList.remove("dragging");
    });
  };

  window.setupDropZones = (lists, keys, getTasks, render) => {
    lists.forEach((list, i) => {
      list.addEventListener("dragover", (e) => e.preventDefault());

      list.addEventListener("drop", () => {
        const task = getTasks().find((t) => t.id === draggedTaskId);

        if (!task) return;

        task.column = keys[i];
        render();
      });
    });
  };
})();