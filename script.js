let tasks = [];

function addTask() {
  let text = document.getElementById("taskInput").value.trim();
  let date = document.getElementById("deadlineInput").value;

  if (text === "") return;

  tasks.push({ text, date, completed: false });
  document.getElementById("taskInput").value = "";
  document.getElementById("deadlineInput").value = "";
  renderTasks();
}

function renderTasks(filteredTasks = tasks) {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  if (filteredTasks.length === 0) {
    list.innerHTML = '<p class="empty-msg">No tasks found.</p>';
    updateProgress();
    return;
  }

  filteredTasks.forEach((task, index) => {
    let realIndex = tasks.indexOf(task);

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerHTML = task.text
      + (task.date ? `<span class="task-date">📅 ${task.date}</span>` : "");
    if (task.completed) span.classList.add("completed");

    let btns = document.createElement("div");
    btns.className = "task-btns";

    let checkBtn = document.createElement("button");
    checkBtn.className = "btn-check";
    checkBtn.title = "Mark complete";
    checkBtn.innerHTML = "✔";
    checkBtn.onclick = () => {
      tasks[realIndex].completed = !tasks[realIndex].completed;
      renderTasks();
    };

    let delBtn = document.createElement("button");
    delBtn.className = "btn-del";
    delBtn.title = "Delete";
    delBtn.innerHTML = "✕";
    delBtn.onclick = () => {
      tasks.splice(realIndex, 1);
      renderTasks();
    };

    btns.appendChild(checkBtn);
    btns.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(btns);
    list.appendChild(li);
  });

  updateProgress();
}

function searchTask() {
  let value = document.getElementById("searchInput").value.toLowerCase();
  let filtered = tasks.filter(t => t.text.toLowerCase().includes(value));
  renderTasks(filtered);
}

function filterTask() {
  let type = document.getElementById("filter").value;
  let filtered = tasks;
  if (type === "completed") filtered = tasks.filter(t => t.completed);
  if (type === "pending")   filtered = tasks.filter(t => !t.completed);
  renderTasks(filtered);
}

function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let total = tasks.length;
  let percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  document.getElementById("progressText").innerText = percent + "%";
  document.getElementById("progressFill").style.width = percent + "%";
}

// Allow Enter key to add task
document.addEventListener("DOMContentLoaded", () => {
  let input = document.getElementById("taskInput");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addTask();
    });
  }
});
