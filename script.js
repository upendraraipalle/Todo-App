const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");

let todos = [];

function saveTodos(){

     localStorage.setItem("todos", JSON.stringify(todos));

}

function displayTodos(tasks = todos){
    
        todoList.innerHTML = "";

        if(tasks.length === 0){

         const message = document.createElement("p");
         message.textContent = "No tasks available";
    
         todoList.appendChild(message);

         return;
       }

        tasks.forEach(function(task, index) {

            const li = document.createElement("li");
            const taskText = document.createElement("span");
            taskText.textContent = task.text;

            li.addEventListener("click", function () {

            task.completed = !task.completed;

            saveTodos();

            displayTodos();

           });

            if(task.completed){
                taskText.classList.add("completed");
            }

            const editBtn = document.createElement("button");
            editBtn.classList.add("edit-btn");
            editBtn.textContent = "Edit";

            editBtn.addEventListener("click",function(event){

                event.stopPropagation();

                const updatedTask = prompt("Edit your task...",task.text);

                if(updatedTask !== null && updatedTask.trim() !== ""){

                    task.text = updatedTask.trim();

                    saveTodos();
                    displayTodos();

                }
            })

            const delBtn = document.createElement("button");
            delBtn.classList.add("delete-btn");
            delBtn.textContent = "Delete";

            delBtn.addEventListener("click",function(event){
                
                event.stopPropagation();

              const confirmDelete = confirm("Are you sure?");

              if(confirmDelete){

                  todos.splice(index,1);

                saveTodos();

                displayTodos();
              }

            })
            const btnContainer = document.createElement("div");

            btnContainer.appendChild(editBtn);
            btnContainer.appendChild(delBtn);

            li.appendChild(btnContainer);

            li.appendChild(taskText);

            li.appendChild(editBtn);

            li.appendChild(delBtn);

            todoList.appendChild(li);

      });
    }

function loadTodos(){

    const storedTodos = localStorage.getItem("todos");

    if(storedTodos){

        todos = JSON.parse(storedTodos);
        
    }

    displayTodos();

}    

addBtn.addEventListener("click",function(){
    const task = todoInput.value.trim();

    if(task === ""){
        alert("please enter the task!");
        return;
    }

    todos.push({
        text:task,
        completed:false
    });

    saveTodos();

    displayTodos();

    todoInput.value = "";

});

todoInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        addBtn.click();
    }
});

searchInput.addEventListener("input",function(){

    const searchText = searchInput.value.toLowerCase();

    const filteredTodos = todos.filter(function(task){
        return task.text.toLowerCase().includes(searchText);
    });

    displayTodos(filteredTodos);

});

loadTodos();