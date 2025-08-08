const input=document.querySelector("input");
const add=document.getElementById("add");
const parent = document.querySelector(".todo-container");

function addTask(task){
    if(!task)
    return
    let div = document.createElement("div") //Creating a div element which will show the task.
    div.classList.add("taski"); //Adding class to the newly created div element.
    div.textContent = task;
    
    let del = document.createElement("button");
    del.classList.add("delete");
    del.textContent = "Delete";

    div.appendChild(del);
    parent.appendChild(div);
}

parent.addEventListener("click",e=>{
    let clicked = e.target;
    if(clicked.textContent==='Delete')
    clicked.parentElement.remove();
})

add.addEventListener("click",(e)=>{
    e.preventDefault();

    //Taking value of input from DOM.
    let task = input.value;
    input.value=""; //Resetting the input field.
    
    addTask(task); // To display the added task on screen.
})