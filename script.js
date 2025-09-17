let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("add");

let taskList = document.getElementById("taskList");
let taskId = 0;

let editArea = document.getElementById("editarea");
let editInput = document.getElementById("editInput");
let editString = "";
let others = document.getElementById("no-edit");
let taskClicked;

let tasks = [];

function createTask(title, description="<i>no description yet...</i>"){
    let newTask = {
        taskNum: taskId++,
        title: title,
        description: description,
    }
    tasks.push(newTask);
    displayTask(newTask);
    return newTask;
}

function displayTask(taskObject = {title:"", description:""}){
    taskList.innerHTML += `
    <div class='task'>
        <p class='title'>${taskObject.title}</p>
        <p><i>${taskObject.description}</i></p>
        <div class="buttons">
            <input type='checkbox' class="done" id=${taskObject.taskNum}>
            <div class="buttons-left">
                <button class="edit" id=${taskObject.taskNum}>Edit</button>
                <button class="delete" id=${taskObject.taskNum}>Delete</button>
            </div>
        </div>
    </div>
    `;
    tasks.pop();
}

function addTask(){
    if(taskInput.value === ""){
        alert("Please enter a task title.");
        taskInput.focus();
        return
    }
    createTask(taskInput.value);
    taskInput.value = "";
    addEvents();
    taskInput.focus(); 
}

function showEdit(event){
    editArea.style.display = 'block';
    others.style.filter = "brightness(50%)";
    setTimeout(() => {
        editArea.style.opacity = "1";
    }, 100);
    taskClicked = event.target.closest('.task');
}

function editTask(){
    editString = editInput.value;
    editInput.value = "";
    editArea.style.display = 'none';
    others.style.filter = "brightness(100%)";
    editArea.style.opacity = "0";
    taskClicked.querySelector("i").innerText = editString;
}

function deletetask(event){
    let taskDiv = event.target.closest('.task');
    taskDiv.remove();
    taskInput.focus();
}

function cancelButton(){
    editArea.style.display='none';
    others.style.filter='brightness(100%)';
    editArea.style.opacity = "0";
}

function strikeThrough(event){
    let taskDiv = event.target.closest('.task');
    let formerString = taskDiv.querySelector('.title').innerHTML;
    taskDiv.querySelector('.title').innerHTML = `<s>${formerString}</s>`;
    taskDiv.querySelector('.delete').innerText = "Remove";
    taskDiv.querySelector('.edit').remove();
    taskDiv.querySelector('i').innerHTML = "Done!";
    event.target.remove();
}

function addEvents(){
    let editButtons = document.querySelectorAll(".edit");
    let deleteButtons = document.querySelectorAll(".delete");
    let checkBoxes = document.querySelectorAll(".done");

    editButtons.forEach(button => {
        button.addEventListener("click", showEdit)
    });

    deleteButtons.forEach(button => {
        button.addEventListener("click", deletetask);
    });

    checkBoxes.forEach(checkBox => {
        checkBox.addEventListener('click', strikeThrough);
    });
}
