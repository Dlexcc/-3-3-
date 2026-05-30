let tasks = [];


const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterSelect = document.getElementById('filterSelect');


addBtn.addEventListener('click', addTask);


taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

filterSelect.addEventListener('change', renderTasks);


function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

   
    const task = {
        id: Date.now(), 
        text: taskText,
        complete: false
    };

   
    tasks.push(task);

   
    taskInput.value = '';

    renderTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.complete = !task.complete;
        renderTasks();
    }
}


function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}


function renderTasks() {
    const filterValue = filterSelect.value;
    taskList.innerHTML = '';


    let filteredTasks = tasks;

    if (filterValue === 'complete') {
        filteredTasks = tasks.filter(t => t.complete === true);
    } else if (filterValue === 'incomplete') {
        filteredTasks = tasks.filter(t => t.complete === false);
    }


    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">Нет задач</div>';
        return;
    }


    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.complete ? 'complete' : 'incomplete'}`;

        li.innerHTML = `
            <div class="task-content">
                ${task.text}
            </div>
            <div class="task-buttons">
                <button class="toggle-btn" onclick="toggleTask(${task.id})">
                    ${task.complete ? '↩️ Вернуть' : '✓ Готово'}
                </button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">
                    Удалить
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}
