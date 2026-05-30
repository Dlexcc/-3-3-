// Массив для хранения всех задач
let tasks = [];

// Ссылки на элементы DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterSelect = document.getElementById('filterSelect');

// Событие на кнопку "Добавить"
addBtn.addEventListener('click', addTask);

// Событие на Enter в инпуте
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Событие на select фильтр
filterSelect.addEventListener('change', renderTasks);

// Функция добавления задачи
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

    // Создаем объект задачи с complete = false
    const task = {
        id: Date.now(), // Уникальный ID
        text: taskText,
        complete: false
    };

    // Добавляем задачу в массив
    tasks.push(task);

    // Очищаем инпут
    taskInput.value = '';

    // Перерисовываем список
    renderTasks();
}

// Функция переключения статуса выполнения задачи
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.complete = !task.complete;
        renderTasks();
    }
}

// Функция удаления задачи
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

// Функция отрисовки задач
function renderTasks() {
    const filterValue = filterSelect.value;
    taskList.innerHTML = '';

    // Фильтруем задачи в зависимости от выбора
    let filteredTasks = tasks;

    if (filterValue === 'complete') {
        filteredTasks = tasks.filter(t => t.complete === true);
    } else if (filterValue === 'incomplete') {
        filteredTasks = tasks.filter(t => t.complete === false);
    }

    // Если нет задач
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">Нет задач</div>';
        return;
    }

    // Отрисовываем каждую задачу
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
                    🗑️ Удалить
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// Инициализация - отрисовываем пустой список при загрузке
renderTasks();
