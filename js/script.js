document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const taskInput = document.getElementById('task');
  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const todoList = document.getElementById('todo-list');
  const deleteAllBtn = document.getElementById('delete-all');
  const noTaskMessage = document.getElementById('no-task');

  function checkIfEmpty() {
    noTaskMessage.style.display = todoList.children.length === 0 ? 'block' : 'none';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const task = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (!task || !date || !time) {
      alert('Please complete all fields.');
      return;
    }

    const tr = document.createElement('tr');

    const taskTd = document.createElement('td');
    taskTd.textContent = task;

    const dateTd = document.createElement('td');
    dateTd.textContent = date;

    const timeTd = document.createElement('td');
    timeTd.textContent = time;

    const statusTd = document.createElement('td');
    statusTd.textContent = 'Pending';

    const actionsTd = document.createElement('td');

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Mark as Done';
    doneBtn.addEventListener('click', () => {
      statusTd.textContent = 'Done';
      taskTd.style.textDecoration = 'line-through';
      taskTd.style.color = 'gray';
      dateTd.style.textDecoration = 'line-through';
      dateTd.style.color = 'gray';
      timeTd.style.textDecoration = 'line-through';
      timeTd.style.color = 'gray';
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      todoList.removeChild(tr);
      checkIfEmpty();
    });

    actionsTd.appendChild(doneBtn);
    actionsTd.appendChild(deleteBtn);

    tr.appendChild(taskTd);
    tr.appendChild(dateTd);
    tr.appendChild(timeTd);
    tr.appendChild(statusTd);
    tr.appendChild(actionsTd);

    todoList.appendChild(tr);

    taskInput.value = '';
    dateInput.value = '';
    timeInput.value = '';

    checkIfEmpty();
  });

  deleteAllBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete all tasks?')) {
      todoList.innerHTML = '';
      checkIfEmpty();
    }
  });

  // Initial check on load
  checkIfEmpty();
});
