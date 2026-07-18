function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;

    let buttonDiv = document.createElement("div");
    buttonDiv.className = "task-buttons";

    // Complete Button
    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Completed";
    completeBtn.className = "completeBtn";

    completeBtn.onclick = function(){
        span.classList.toggle("completed");
    };

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";

    deleteBtn.onclick = function(){
        li.remove();
    };

    buttonDiv.appendChild(completeBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonDiv);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}