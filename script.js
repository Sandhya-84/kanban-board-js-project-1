// -------------------- GLOBAL DATA --------------------
let tasksData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');

let dragElement = null;

// -------------------- LOAD FROM LOCAL STORAGE --------------------
if (localStorage.getItem("tasksData")) {
    const data = JSON.parse(localStorage.getItem("tasksData"));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            const div = createTaskElement(task.title, task.desc);
            column.appendChild(div);
        });
    }
}

// -------------------- CREATE TASK FUNCTION --------------------
function createTaskElement(title, desc) {
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", true);

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `;

    // Drag start
    div.addEventListener("dragstart", () => {
        dragElement = div;
    });

    // Delete button
    div.querySelector("button").addEventListener("click", () => {
        div.remove();
        updateDataAndCounts();
    });

    return div;
}

// -------------------- UPDATE COUNTS + LOCAL STORAGE --------------------
function updateDataAndCounts() {
    [todo, progress, done].forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        tasksData[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector("h2").innerText,
            desc: t.querySelector("p").innerText
        }));

        count.innerHTML = tasks.length;
    });

    localStorage.setItem("tasksData", JSON.stringify(tasksData));
}

// -------------------- DRAG EVENTS FOR COLUMNS --------------------
function addDragEventOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updateDataAndCounts(); // ✅ single clean call
    });
}

// Apply drag events
addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

// -------------------- MODAL --------------------
const togglemodalbutton = document.querySelector('#toggleModal');
const modal = document.querySelector('.modal');
const modalbg = document.querySelector('.modal .bg');
const addtaskbutton = document.querySelector('#addTask');

togglemodalbutton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalbg.addEventListener("click", () => {
    modal.classList.remove("active");
});

// -------------------- ADD TASK --------------------
addtaskbutton.addEventListener("click", () => {
    const tasktitle = document.querySelector('#tasktitleinput').value;
    const taskdesc = document.querySelector('#taskdescinput').value;

    const div = createTaskElement(tasktitle, taskdesc);

    todo.appendChild(div);

    modal.classList.remove("active");

    // Clear inputs (optional but good UX)
    document.querySelector('#tasktitleinput').value = "";
    document.querySelector('#taskdescinput').value = "";

    updateDataAndCounts();
});

// -------------------- INITIAL COUNT UPDATE --------------------
updateDataAndCounts();