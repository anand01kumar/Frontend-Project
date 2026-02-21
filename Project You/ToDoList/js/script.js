const task = document.querySelector("#task");
const items = document.querySelector("#list-item");

function addTask() {
  if (task.value === "") {
    window.alert("Empty Value");
    return;
  }
  let newitem = document.createElement("li");
  newitem.innerHTML = `${task.value} <button><i class="fa-solid fa-trash" style="color: #ffffff;"></i></button>`;
  items.appendChild(newitem);
  task.value = "";
  newitem.querySelector("button").addEventListener("click", () => {
    newitem.remove();
  });
}
function clear() {
  items.innerHTML=""; // Corrected to properly clear the list
}