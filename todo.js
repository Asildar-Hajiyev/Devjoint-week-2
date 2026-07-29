(function () {
  let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];

  const columnLists = document.querySelectorAll(".task-list");
  const columnKeys = ["todo", "progress", "done"];

  const form = document.querySelector(".task-form");
  const modal = document.querySelector(".modal-overlay");

  const titleInput = form.querySelector("input");
  const descInput = form.querySelector("textarea");
  const prioritySelect = form.querySelector("select");

  const priorityMap = {
    "Yüksək (High)": "high",
    "Orta (Medium)": "medium",
    "Aşağı (Low)": "low",
  };

  const priorityText = {
    high: "Yüksək",
    medium: "Orta",
    low: "Aşağı",
  };

  function saveTasks() {
    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    const filters = window.getSearchFilters
      ? window.getSearchFilters()
      : { text: "", priority: "Bütün Prioritetlər" };
    const query = filters.text.trim().toLowerCase();

    columnLists.forEach((list) => (list.innerHTML = ""));

    tasks.forEach((task) => {
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.desc.toLowerCase().includes(query);

      const matchesPriority =
        filters.priority === "Bütün Prioritetlər" ||
        priorityText[task.priority] === filters.priority;

      if (!matchesSearch || !matchesPriority) return;
      const card = document.createElement("div");
      card.className = "task-card";
      card.draggable = true;
      card.dataset.id = task.id;

      card.innerHTML = `
        <button class="delete-btn">
        <i class="fa-solid fa-xmark"></i>
        </button>

        <h3>${task.title}</h3>

        <p>${task.desc}</p>

        <span class="priority ${task.priority}">
        ${priorityText[task.priority]}
        </span>
      `;

      attachDragEvents(card, task.id);

      card.querySelector(".delete-btn").onclick = () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        renderTasks();
      };

      const index = columnKeys.indexOf(task.column);
      columnLists[index].append(card);
      window.renderTasks = renderTasks;
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!titleInput.value || !priorityMap[prioritySelect.value]) {
      alert("Bütün sahələri doldurun");
      return;
    }

    tasks.push({
      id: Date.now(),
      title: titleInput.value,
      desc: descInput.value,
      priority: priorityMap[prioritySelect.value],
      column: "todo",
    });

    saveTasks();
    renderTasks();

    form.reset();
    modal.style.display = "none";
  });

  setupDropZones(
    columnLists,
    columnKeys,
    () => tasks,
    () => {
      saveTasks();
      renderTasks();
    },
  );

  renderTasks();
})();
