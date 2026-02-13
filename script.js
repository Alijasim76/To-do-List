//getting all the needed element 

const inputField=document.querySelector(".input-field textarea"),
todoList=document.querySelector(".todolist"),
pendingNum=document.querySelector(".Pending-num"),
clearButton=document.querySelector(".clear-button");

function alltasks(){
    let tasks=document.querySelectorAll(".pending");

    pendingNum.textContent = tasks.length === 0 ? "no" : tasks.length ;

    let allList=document.querySelectorAll(".list")
    if(allList.length>0){
        todoList.style.marginTop="20px"
        clearButton.style.pointerEvents="auto";
        return;
    }
    todoList.style.marginTop="0px"
    clearButton.style.pointerEvents="none";

}

inputField.addEventListener("keyup",(e) => {
    let inputval=inputField.value.trim();
    // console.log(inputval);
    if(e.key ==="Enter" &&inputval.length > 0){
        // console.log("valid")
        let litag=` <li class="list pending" onclick="handleStatus(this)">
                <input type="checkbox">
                <span class="task">${inputval}</span>
                 <i class="uil uil-trash" onclick="deleteTasks(this)"></i>
            </li>`;
            todoList.insertAdjacentHTML("beforeend",litag);
            inputField.value=""
            alltasks()
    }
})

function handleStatus(e){
    const checkbox=e.querySelector("input")
    checkbox.checked=checkbox.checked ?false:true;
    
    e.classList.toggle("pending")
    alltasks()
}

function deleteTasks(e){
e.parentElement.remove()
            alltasks()

}
clearButton.addEventListener("click",()=>{
    todoList.innerHTML="";
            alltasks()


})