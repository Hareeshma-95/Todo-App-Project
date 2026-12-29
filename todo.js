
document.addEventListener('DOMContentLoaded', () => {

    const task = document.querySelector('#task');
    const tasks = document.querySelector('#tasks');

    const addBtn = document.querySelector('#submit');
    const updateBtn = document.querySelector('#update');
    const deleteBtn = document.querySelector('#delete');

    let selectedTask = null;

    updateBtn.disabled = true;
    deleteBtn.disabled = true;


    // CREATE FUNCTION
    function create() {

        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        const span = document.createElement('span');
        span.textContent = task.value;

        li.append(checkbox, span);
        tasks.append(li);

        // Select a task
        checkbox.onclick = () => {

            // Uncheck other checkboxes
            document.querySelectorAll('#tasks input').forEach(box => {
                if (box !== checkbox)
                    box.checked = false;
            });

            if (checkbox.checked) {

                selectedTask = li;
                task.value = span.textContent;

                updateBtn.disabled = false;
                deleteBtn.disabled = false;

            }
            else {

                selectedTask = null;
                task.value = '';

                updateBtn.disabled = true;
                deleteBtn.disabled = true;

            }
        };

        task.value = '';
    }


    // READ FUNCTION
    function read() {

        document.querySelectorAll('#tasks li').forEach(li => {
            console.log(li.textContent);
        });

    }


    // UPDATE FUNCTION
    function update() {

        if (selectedTask && task.value.trim() !== '') {

            selectedTask.querySelector('span').textContent = task.value;

            selectedTask.querySelector('input').checked = false;

            selectedTask = null;
            task.value = '';

            updateBtn.disabled = true;
            deleteBtn.disabled = true;
        }

    }


    // DELETE FUNCTION
    function deleteTask() {

        if (selectedTask) {

            selectedTask.remove();

            selectedTask = null;
            task.value = '';

            updateBtn.disabled = true;
            deleteBtn.disabled = true;
        }

    }


    // ADD BUTTON
    document.querySelector('form').onsubmit = () => {

        if (task.value.trim() !== '') {
            create();
        }

        return false;
    };


    // UPDATE BUTTON
    updateBtn.onclick = update;


    // DELETE BUTTON
    deleteBtn.onclick = deleteTask;


    // DISPLAY TASKS
    read();

});
