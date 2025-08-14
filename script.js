
function addNewTask(){
    var addedTask = document.createElement('li');
    var  ul = document.querySelector("#task")
    ul.appendChild(addedTask);
    var input = document.querySelector("input");
    addedTask.innerHTML = input.value;
    input.value=""
    removeTask(addedTask);
}

function removeTask(addedTask){
    var btn = document.createElement('button');
    addedTask.appendChild(btn);
    btn.innerHTML =  "Remove"
    
    btn.onclick = function(){
        addedTask.remove();
    }
}