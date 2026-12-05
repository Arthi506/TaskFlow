let currentFilter = "all";
let tasks = [];
const searchInput = document.getElementById("searchInput");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Display tasks


function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // Search functionality
    const searchText = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    // Active filter
    if (currentFilter === "active") {
        filteredTasks = filteredTasks.filter(
            task => !task.completed
        );
    }

    // Completed filter
    if (currentFilter === "completed") {
        filteredTasks = filteredTasks.filter(
            task => task.completed
        );
    }
    if (filteredTasks.length === 0) {
    taskList.innerHTML = `
        <li class="empty-message">
            No tasks found. Add a new task!
        </li>
    `;
}

    // Keep your existing forEach rendering code below.

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed
            ? "task-item completed"
            : "task-item";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // Task text
        const span = document.createElement("span");
        span.textContent = task.text;

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            editTask(task.id);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        // Add elements to task
        li.append(
            checkbox,
            span,
            editBtn,
            deleteBtn
        );

        // Add task to HTML
        taskList.appendChild(li);

    });


    updateStats();
}

let editingTaskId = null;

// Get modal elements
const editModal = document.getElementById("editModal");
const editTaskInput = document.getElementById("editTaskInput");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// Open edit modal
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    editingTaskId = id;
    editTaskInput.value = task.text;

    editModal.style.display = "flex";
    editTaskInput.focus();
}

// Save edited task
saveEditBtn.addEventListener("click", () => {
    const updatedText = editTaskInput.value.trim();

    if (updatedText === "") {
        alert("Task cannot be empty!");
        return;
    }

    tasks = tasks.map(task => {
        if (task.id === editingTaskId) {
            return {
                ...task,
                text: updatedText
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();

    editModal.style.display = "none";
    editingTaskId = null;
});

// Cancel editing
cancelEditBtn.addEventListener("click", () => {
    editModal.style.display = "none";
    editingTaskId = null;
});

// Complete task
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Update statistics
function updateStats() {
    const completed = tasks.filter(
        task => task.completed
    ).length;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks();
}

// Button events
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});
loadTasks();
const filterButtons = document.querySelectorAll(
    ".filters button"
);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });

});
searchInput.addEventListener("input", () => {
    renderTasks();
});
// Close modal when clicking outside
editModal.addEventListener("click", (event) => {
    if (event.target === editModal) {
        editModal.style.display = "none";
        editingTaskId = null;
    }
});

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        editModal.style.display = "none";
        editingTaskId = null;
    }
});

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});
