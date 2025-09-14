// ===== Section 3: JavaScript implementation =====

// App State Variables
/** @type {{id:string, taskname:string, description:string, deadline:string|null, done:boolean}[]} */
let tasks = [];

/** Persist + load from localStorage **/
const STORAGE_KEY = "task-tracker.tasks";

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : [];
  } catch {
    tasks = [];
  }
}

/** DOM helpers **/
const $ = (sel) => document.querySelector(sel);

/** Form + table element refs **/
let form, tbody, nameInput, descInput, dateInput, clearAllBtn;

// ===== Section 3.4: Functions and Event Listeners =====

/** Handle form submission: validate + push task + re-render */
function handleSubmission(e) {
  e.preventDefault();
  // Read inputs
  const taskname = nameInput.value.trim();
  const description = descInput.value.trim();
  const deadline = dateInput.value ? dateInput.value : null;

  // Validate input (basic)
  let valid = true;
  if (!taskname) {
    $("#taskNameError").textContent = "Task name is required.";
    valid = false;
  } else {
    $("#taskNameError").textContent = "";
  }

  // Optional: validate date format if provided
  if (deadline && isNaN(Date.parse(deadline))) {
    $("#taskNameError").textContent = "Please provide a valid deadline date.";
    valid = false;
  }

  if (!valid) return;

  // Update state
  const id = cryptoRandomId();
  tasks.push({ id, taskname, description, deadline, done: false });
  save();

  // Clear inputs + re-render
  form.reset();
  renderTable();
}

/** Render tasks into the table body */
function renderTable() {
  if (!tbody) return;
  if (!Array.isArray(tasks)) tasks = [];

  tbody.innerHTML = tasks
    .map((t, idx) => {
      const deadline = t.deadline ? new Date(t.deadline).toLocaleDateString() : "—";
      const status = t.done ? '<span class="badge done">Done</span>' : '<span class="badge pending">Pending</span>';
      return `
        <tr data-id="${t.id}">
          <td>${idx + 1}</td>
          <td>${escapeHtml(t.taskname)}</td>
          <td>${escapeHtml(t.description || "")}</td>
          <td>${deadline}</td>
          <td>${status}</td>
          <td>
            <div class="action-row">
              <button type="button" data-action="toggle">${t.done ? "Undo" : "Done"}</button>
              <button type="button" data-action="delete" class="danger">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

/** Table click handler for row actions */
function handleTableClick(e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  const tr = e.target.closest("tr[data-id]");
  if (!tr) return;
  const id = tr.getAttribute("data-id");
  const action = btn.getAttribute("data-action");

  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return;

  if (action === "toggle") {
    tasks[idx].done = !tasks[idx].done;
  } else if (action === "delete") {
    tasks.splice(idx, 1);
  }
  save();
  renderTable();
}

/** Clear all tasks (with confirm) */
function handleClearAll() {
  if (!tasks.length) return;
  if (confirm("Delete all tasks? This cannot be undone.")) {
    tasks = [];
    save();
    renderTable();
  }
}

// ===== Utilities =====
function cryptoRandomId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ===== Init =====
function init() {
  form = $("#taskForm");
  tbody = $("#taskBody");
  nameInput = $("#taskName");
  descInput = $("#taskDescription");
  dateInput = $("#taskDeadline");
  clearAllBtn = $("#clearAll");

  load();
  renderTable();

  form.addEventListener("submit", handleSubmission);
  tbody.addEventListener("click", handleTableClick);
  clearAllBtn.addEventListener("click", handleClearAll);
}

document.addEventListener("DOMContentLoaded", init);
