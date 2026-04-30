const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let allTodos = [];

todoForm.addEventListener('submit', function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
    const todoText = todoInput.value.trim();

    if(todoText === "") return;

    const todoObject = {
        text: todoText,
        completed: false,
        id: Date.now()
    };

    allTodos.push(todoObject);
    renderTodos();
    todoInput.value = "";
}

function renderTodos(){
    todoList.innerHTML = "";

    allTodos.forEach(todo => {
        const li = document.createElement("li");
        li.classList.add("todo");

        li.innerHTML = `
            <input type="checkbox" id="${todo.id}" ${todo.completed ? "checked" : ""}>

            <label class="custom-checkbox" for="${todo.id}">
                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 0 24 24">
                    <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/>
                </svg>
            </label>

            <label for="${todo.id}" class="todo-text">
                ${todo.text}
            </label>

            <button class="delete-button" data-id="${todo.id}">
                <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 24 24">
                    <path d="M6 7h12v14H6zM9 4h6l1 2H8l1-2z"/>
                </svg>
            </button>
        `;

        li.querySelector("input").addEventListener("change", () => {
            todo.completed = !todo.completed;
            renderTodos();
        });

        li.querySelector(".delete-button").addEventListener("click", () => {
            allTodos = allTodos.filter(t => t.id !== todo.id);
            renderTodos();
        });

        todoList.appendChild(li);
    });
}