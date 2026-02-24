(function () {
    'use strict';

    const addForm = document.getElementById('addForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    function addTask(text) {
        const trimmed = (text || '').trim();
        if (!trimmed) return;

        const li = document.createElement('li');
        li.className = 'task-item';
        li.dataset.id = Date.now().toString();

        const check = document.createElement('input');
        check.type = 'checkbox';
        check.className = 'task-check';
        check.ariaLabel = 'Mark complete';

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = trimmed;
        span.contentEditable = 'true';
        span.setAttribute('role', 'textbox');
        span.setAttribute('aria-label', 'Task text, click to edit');

        span.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                span.blur();
            }
        });
        span.addEventListener('blur', function () {
            const value = span.textContent.trim();
            span.textContent = value || 'Untitled task';
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'task-delete';
        delBtn.textContent = 'Delete';
        delBtn.ariaLabel = 'Delete task';

        check.addEventListener('change', function () {
            li.classList.toggle('done', check.checked);
        });

        delBtn.addEventListener('click', function () {
            li.remove();
        });

        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);

        taskInput.value = '';
        taskInput.focus();
    }

    addForm.addEventListener('submit', function (e) {
        e.preventDefault();
        addTask(taskInput.value);
    });
})();
