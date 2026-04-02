// Завдання: написати додаток “список справ”

// Необхідний функціонал - форма вводу і кнопка, за натиснення на яку записаний у форму текст відображається елементом списку).

// Опціональний функціонал (завдання з зірочкою): кожен елемент має кнопку “видалення”, за натиснення на яку елемент списку видаляється і зникає.

// Ця задача потребує мислення в першу чергу про дані (інформацію від користувача, яка має десь зберігатись), і вже в другу чергу - про елементи, які рендеряться на екран. Спробуйте в першу чергу спиратись на дані, а потім синхронізовувати їх і елементи на екрані.

// Стилістично оформити власним за смаком.

"use strict";

let tasks = [];

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const listContainer = document.getElementById("todo-list");
const errorMessage = document.getElementById("error-message");

renderTasks();

input.addEventListener("input", () => {
  errorMessage.classList.add("hidden");
  input.classList.remove("input-error");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const textValue = input.value.trim();

  if (textValue === "") {
    errorMessage.classList.remove("hidden");
    input.classList.add("input-error");
    return;
  }

  const newTask = {
    id: Date.now(),
    text: textValue,
  };

  tasks.push(newTask);
  input.value = "";
  renderTasks();
});

function renderTasks() {
  listContainer.innerHTML = "";
  const taskElements = tasks.map((t) => createTaskElement(t));
  listContainer.append(...taskElements);
}

function createTaskElement(task) {
  const taskItemEl = document.createElement("li");
  taskItemEl.classList.add("taskItem");

  const taskTextEl = createTaskText(task.text);
  const deleteBtn = createDeleteButton(task.id);
  taskItemEl.append(taskTextEl, deleteBtn);
  return taskItemEl;
}

function createTaskText(text) {
  const textEl = document.createElement("span");
  textEl.classList.add("taskText");
  textEl.textContent = text;
  return textEl;
}

function createDeleteButton(taskId) {
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.type = "button";
  deleteBtn.setAttribute("aria-label", "Delete the task");

  const trashIcon = document.createElement("i");
  trashIcon.classList.add("fa-solid", "fa-trash", "trashIcon");

  deleteBtn.append(trashIcon);

  function deleteTask() {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
  }

  deleteBtn.onclick = deleteTask;

  return deleteBtn;
}
