console.log("CraftFlow JavaScript is connected!");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const errorMessage = document.getElementById("error-message");

let tasks = [];
function createTask(taskText) {
    return {
        text: taskText,
        completed: false
    };
}
function countOutstandingTasks(taskArray) {
    let count = 0;

    for (let task of taskArray) {
        if (task.completed === false) {
            count++;
        }
    }

    return count;
}

function displayTasks(taskArray) {
    taskList.textContent = "";

    for (let i = 0; i < taskArray.length; i++) {
        const listItem = document.createElement("li");
        listItem.textContent = taskArray[i].text;

        const completeButton = document.createElement("button");
        completeButton.textContent = "Complete";
            if (taskArray[i].completed === true) {
               completeButton.textContent = "Completed";
               completeButton.disabled = true;
        } else {
              completeButton.textContent = "Complete";
    }
              completeButton.type = "button";
        completeButton.addEventListener("click", function() {
            taskArray[i].completed = true;
            displayTasks(tasks);
            taskCount.textContent = countOutstandingTasks(tasks);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            taskArray.splice(i, 1);
            displayTasks(tasks);
            taskCount.textContent = countOutstandingTasks(tasks);
        });

        listItem.appendChild(completeButton);
        listItem.appendChild(deleteButton);
        taskList.appendChild(listItem);
    }
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Please enter a task.";
    } else {
        errorMessage.textContent = "";

        const newTask = createTask(taskText);

        tasks.push(newTask);
        displayTasks(tasks);

        taskCount.textContent = countOutstandingTasks(tasks);

        taskInput.value = "";
    }
});