let input = document.getElementById("input");
let li = document.getElementById("list-container");

function add() {
    if (input.value == "") {
        alert("Please enter a task");
    } else {
        let list = document.createElement("li");

        list.innerHTML = `
            <input type="checkbox" class="check">
            <span>${input.value}</span>
            <div class="icons">
            <i class="fa-solid fa-pen edit"></i>
            <i class="fa-solid fa-trash delete"></i>
            </div>
        `;

        li.appendChild(list);

        let editIcon = list.querySelector(".edit");
        let deleteIcon = list.querySelector(".delete");
        let task = list.querySelector("span");
        let check=list.querySelector(".check");

        check.addEventListener("change", function () {
            if (check.checked) {
                task.style.textDecoration = "line-through";
            } else {
                task.style.textDecoration = "none";
            }
        });

        deleteIcon.addEventListener("click", function () {
            list.remove();
        });

        editIcon.addEventListener("click", function () {
            let newTask = prompt("Edit your task:", task.innerText);

            if (newTask !== null && newTask.trim() !== "") {
                task.innerText = newTask;
            }
        });

        input.value = "";
    }
}