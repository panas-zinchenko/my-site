const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    list.innerHTML = '';

    todos.forEach(function (todo, index) {
        const item = document.createElement('li');
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;
        checkbox.addEventListener('change', function () {
            todo.done = checkbox.checked;
            renderTodos();
        });

        const text = document.createElement('span');
        text.textContent = todo.text;
        if (todo.done) {
            text.style.textDecoration = 'line-through';
        }

        label.append(checkbox, text);
        item.append(label);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Видалити';
        deleteButton.addEventListener('click', function () {
            todos.splice(index, 1);
            renderTodos();
        });

        item.append(deleteButton);
        list.append(item);
    });
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === '') {
        return;
    }

    todos.push({ text: text, done: false });
    renderTodos();
    input.value = '';
});
renderTodos();