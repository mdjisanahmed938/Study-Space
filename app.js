const starterTasks = [
  { id: 1, title: "Finish algebra worksheet", subject: "Math", done: false },
  { id: 2, title: "Read pages 42–50", subject: "History", done: true },
  { id: 3, title: "Review biology notes", subject: "Science", done: false }
];
let tasks = JSON.parse(localStorage.getItem("studyspace-tasks") || "null") || starterTasks;
let currentFilter = "all";
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");

function saveTasks() {
  localStorage.setItem("studyspace-tasks", JSON.stringify(tasks));
  renderTasks();
}
function renderTasks() {
  const visible = tasks.filter(task => currentFilter === "all" ||
    (currentFilter === "done" ? task.done : !task.done));
  taskList.innerHTML = "";
  visible.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-row ${task.done ? "done" : ""}`;
    const check = document.createElement("input");
    check.type = "checkbox"; check.className = "task-check"; check.checked = task.done;
    check.setAttribute("aria-label", `Mark ${task.title} as ${task.done ? "not done" : "done"}`);
    check.addEventListener("change", () => { task.done = check.checked; saveTasks(); });
    const info = document.createElement("div"); info.className = "task-info";
    const title = document.createElement("strong"); title.textContent = task.title;
    const subject = document.createElement("small"); subject.textContent = task.subject;
    info.append(title, subject);
    const remove = document.createElement("button"); remove.className = "delete-task";
    remove.type = "button"; remove.textContent = "×"; remove.setAttribute("aria-label", `Delete ${task.title}`);
    remove.addEventListener("click", () => { tasks = tasks.filter(item => item.id !== task.id); saveTasks(); });
    li.append(check, info, remove); taskList.append(li);
  });
  emptyState.style.display = visible.length ? "none" : "block";
  document.querySelector("#completed-count").textContent = tasks.filter(t => t.done).length;
  document.querySelector("#remaining-count").textContent = tasks.filter(t => !t.done).length;
}
document.querySelector("#task-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#task-input");
  const title = input.value.trim();
  if (!title) return;
  tasks.unshift({ id: Date.now(), title, subject: document.querySelector("#task-subject").value, done: false });
  input.value = ""; currentFilter = "all";
  document.querySelectorAll(".filter").forEach(button => button.classList.toggle("active", button.dataset.filter === "all"));
  saveTasks();
});
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderTasks();
}));
document.querySelector("#clear-done").addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done); saveTasks();
});
document.querySelector("#add-task-top").addEventListener("click", () => {
  document.querySelector("#task-input").focus();
  document.querySelector("#tasks").scrollIntoView({ behavior: "smooth" });
});
const notes = document.querySelector("#notes-input");
notes.value = localStorage.getItem("studyspace-notes") || "";
notes.addEventListener("input", () => {
  localStorage.setItem("studyspace-notes", notes.value);
  document.querySelector("#save-status").textContent = "Saved on this device";
});
document.querySelector("#clear-notes").addEventListener("click", () => {
  notes.value = ""; localStorage.removeItem("studyspace-notes");
});
document.querySelector("#today-label").textContent =
  new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();
renderTasks();
