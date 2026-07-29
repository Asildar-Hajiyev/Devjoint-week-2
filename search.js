(function () {
const searchInput = document.querySelector('.search-box input');
const priorityFilter = document.querySelector('.priority-filter');

// todo.js render zamanı bu funksiyanı çağırıb cari filtrləri götürür
window.getSearchFilters = function () {
  return {
    text: searchInput.value,
    priority: priorityFilter.value
  };
};

searchInput.addEventListener('input', () => {
  if (window.renderTasks) window.renderTasks();
});

priorityFilter.addEventListener('change', () => {
  if (window.renderTasks) window.renderTasks();
});
})();