const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span>${taskInput.value}</span>
    <button class="delete-btn">X</button>
  `;

  li.addEventListener("click", function (e) {
    if (e.target.tagName === "SPAN") {
      li.classList.toggle("completed");
    }
  });

  li.querySelector(".delete-btn").addEventListener("click", function () {
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = "";
}
