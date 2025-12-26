let calendar;

document.addEventListener('DOMContentLoaded', function() {
    const calendarEl = document.getElementById('calendar');
    
    // Initialize FullCalendar
    calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth'
        },
        events: '/get_tasks' // Calendar fetches data directly from Python
    });
    
    calendar.render();
    loadTasks(); // Load the sidebar list
});

function loadTasks() {
    fetch('/get_tasks')
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById('taskList');
        list.innerHTML = '';
        data.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="task-info">
                    <strong>${task.title}</strong>
                    <small>${task.start}</small>
                </div>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            `;
            list.appendChild(li);
        });
    });
}

function addTask() {
    const title = document.getElementById('taskInput').value;
    const date = document.getElementById('taskDate').value;

    if (!title || !date) return alert("Please fill in both fields");

    fetch('/add_task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: title, date: date })
    })
    .then(() => {
        document.getElementById('taskInput').value = '';
        document.getElementById('taskDate').value = '';
        calendar.refetchEvents(); // Sync Calendar
        loadTasks();             // Sync Sidebar
    });
}

function deleteTask(index) {
    fetch('/delete_task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task_id: index })
    })
    .then(() => {
        calendar.refetchEvents(); // Sync Calendar
        loadTasks();             // Sync Sidebar
    });
}