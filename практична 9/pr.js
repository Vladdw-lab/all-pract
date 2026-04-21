document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskNameInput = document.getElementById('task-name');
    const taskCategoryInput = document.getElementById('task-category');
    const taskList = document.getElementById('task-list');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function renderTasks() {
        taskList.innerHTML = ''; 

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-card';

            const taskInfo = document.createElement('div');
            taskInfo.className = 'task-info';

            const titleSpan = document.createElement('span');
            titleSpan.className = 'task-title';
            titleSpan.textContent = task.name;

            const categorySpan = document.createElement('span');
            categorySpan.className = 'task-category';
            categorySpan.textContent = task.category;

            taskInfo.appendChild(titleSpan);
            taskInfo.appendChild(categorySpan);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Видалити';
            deleteBtn.onclick = () => deleteTask(index);

            li.appendChild(taskInfo);
            li.appendChild(deleteBtn);

            taskList.appendChild(li);
        });
    }

    function addTask(event) {
        event.preventDefault();
        
        const newTask = {
            name: taskNameInput.value,
            category: taskCategoryInput.value
        };

        tasks.push(newTask);
        saveToLocalStorage();
        renderTasks();
        
        taskForm.reset();
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveToLocalStorage();
        renderTasks();
    }

    function saveToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    taskForm.addEventListener('submit', addTask);
    renderTasks();
});