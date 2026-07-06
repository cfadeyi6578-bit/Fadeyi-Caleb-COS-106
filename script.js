document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. INTERACTIVE TASK MANAGEMENT SYSTEM
    // ==========================================
    const plannerForm = document.getElementById('planner-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    if (plannerForm && taskInput && taskList) {
        // Global State Array tracking objects
        let tasks = [
            { id: 1, text: 'Complete COS 106 Project Document', completed: false },
            { id: 2, text: 'Complete MTH 108 Graded Tests', completed: true }
        ];

        // Function: Render Array Data Items to DOM
        function renderTasks() {
            taskList.innerHTML = '';
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.completed ? 'completed' : ''}`;
                li.setAttribute('data-id', task.id);

                li.innerHTML = `
                    <span>${task.text}</span>
                    <div class="task-actions">
                        <button class="complete-btn">${task.completed ? 'Undo' : 'Done'}</button>
                        <button class="delete-btn">Delete</button>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }

        // Event Handling: Add Task Items
        plannerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = taskInput.value.trim();
            if (text === '') return;

            const newTask = {
                id: Date.now(),
                text: text,
                completed: false
            };

            tasks.push(newTask);
            taskInput.value = '';
            renderTasks();
        });

        // Event Handling: Complete and Delete operations via event delegation
        taskList.addEventListener('click', (e) => {
            const target = e.target;
            const li = target.closest('.task-item');
            if (!li) return;
            const id = parseInt(li.getAttribute('data-id'));

            if (target.classList.contains('complete-btn')) {
                // Find array record and toggle status
                const task = tasks.find(t => t.id === id);
                if (task) task.completed = !task.completed;
                renderTasks();
            }

            if (target.classList.contains('delete-btn')) {
                // Filter record out of array structure
                tasks = tasks.filter(t => t.id !== id);
                renderTasks();
            }
        });

        // Initial render run invocation
        renderTasks();
    }

    // ==========================================
    // 2. CONTACT JAVASCRIPT FORM VALIDATION
    // ==========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            let isValid = true;

            // Target Fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');

            // Target Errors
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const phoneError = document.getElementById('phone-error');
            const messageError = document.getElementById('message-error');

            // Regex Match Elements
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^\d+$/;

            // Name Validation
            if (name.value.trim() === '') {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }

            // Email Validation
            if (!emailRegex.test(email.value.trim())) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }

            // Phone Validation
            if (!phoneRegex.test(phone.value.trim())) {
                phoneError.style.display = 'block';
                isValid = false;
            } else {
                phoneError.style.display = 'none';
            }

            // Message Validation
            if (message.value.trim() === '') {
                messageError.style.display = 'block';
                isValid = false;
            } else {
                messageError.style.display = 'none';
            }

            // Block Submission Event handling if error checks fail
            if (!isValid) {
                e.preventDefault();
            } else {
                e.preventDefault(); // Stop redirection for submission demonstration
                alert('Thank you! form data structured and passed evaluation checks perfectly.');
                contactForm.reset();
            }
        });
    }
});