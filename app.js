
// GET HTML ELEMENTS

let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const clearCompleted = document.getElementById("clearCompleted");

const filters = document.querySelector(".filters");

let currentFilter = "all";


// LOAD TASKS FROM LOCAL STORAGE

function load() {

    try {

        const data = JSON.parse(localStorage.getItem("tasks")) || [];

        if (!Array.isArray(data)) {
            return [];
        }

        return data.filter(task =>
            task &&
            typeof task.id === "number" &&
            typeof task.text === "string" &&
            typeof task.done === "boolean"
        );

    } catch (error) {

        return [];

    }
}


// SAVE TASKS TO LOCAL STORAGE

function save() {

    try {

        localStorage.setItem("tasks", JSON.stringify(tasks));

    } catch (error) {

        console.error("Unable to save tasks:", error);

    }

}


// DISPLAY TASKS

function render() {

    list.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;

    });


    // SHOW EMPTY MESSAGE

    if (filteredTasks.length === 0) {

        const empty = document.createElement("li");

        empty.className = "empty-message";

        empty.textContent =
            currentFilter === "all"
                ? "No tasks yet. Add your first task!"
                : "No tasks found in this filter.";

        list.appendChild(empty);

    }


    // CREATE TASK ELEMENTS

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = task.done
            ? "task-item done"
            : "task-item";

        li.dataset.id = task.id;


        const text = document.createElement("span");

        text.className = "task-text";

        text.textContent = task.text;


        const actions = document.createElement("div");

        actions.className = "task-actions";


        const toggle = document.createElement("button");

        toggle.type = "button";

        toggle.className = "toggle-btn";

        toggle.textContent = task.done ? "Undo" : "Done";

        toggle.dataset.action = "toggle";


        const del = document.createElement("button");

        del.type = "button";

        del.className = "delete-btn";

        del.textContent = "Delete";

        del.dataset.action = "delete";


        actions.append(toggle, del);

        li.append(text, actions);

        list.appendChild(li);

    });


    // UPDATE REMAINING TASK COUNTER

    const remaining = tasks.filter(task => !task.done).length;

    count.textContent =
        remaining + (remaining === 1 ? " task left" : " tasks left");

}


// ADD NEW TASK

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (!text) {
        input.focus();
        return;
    }

    const newTask = {

        id: Date.now(),

        text: text,

        done: false

    };

    tasks.push(newTask);

    input.value = "";

    save();

    render();

    input.focus();

});


// COMPLETE AND DELETE TASKS

list.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const li = button.closest("li");

    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);

    const action = button.dataset.action;


    // DELETE TASK

    if (action === "delete") {

        tasks = tasks.filter(task => task.id !== id);

    }


    // COMPLETE OR UNDO TASK

    if (action === "toggle") {

        tasks.forEach(task => {

            if (task.id === id) {

                task.done = !task.done;

            }

        });

    }


    save();

    render();

});


// FILTER TASKS

filters.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-filter]");

    if (!button) {
        return;
    }

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach(filter => {

        filter.classList.remove("active");

    });

    button.classList.add("active");

    render();

});


// CLEAR COMPLETED TASKS

clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.done);

    save();

    render();

});


// INITIAL DISPLAY

render();
