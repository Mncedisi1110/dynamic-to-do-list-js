document.addEventListener("DOMContentLoaded",function () {
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");
     function addTask(){
        const taskText = taskInput.value.trim()

        if (taskText == ""){
            alert("Enter task")
        }
        const list = document.createElement("li").textContent = taskText
        const newbutton = document.createElement("button", "class='remove-btn'").textContent = "Remove"
        newbutton.addEventListener("onclick")
        newbutton.appendChild(list)
        list.appendChild(taskList)
        taskInput = "";
     }
     addButton.addEventListener(addTask);
     taskInput.addEventListener('keypress')
        
    
})