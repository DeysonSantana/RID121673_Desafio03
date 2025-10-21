document.addEventListener('DOMContentLoaded', () => {

    const taskForm = document.getElementById('add-task-form');
    const taskInput = document.getElementById('task-title-input');
    const labelInput = document.getElementById('task-label-input');
    const taskList = document.getElementById('task-list');
    const completedTasksSummary = document.getElementById('completed-tasks-summary');

    let tasks = [
        { id: 1, name: 'Implementar protótipo da listagem de tarefas', label: 'ux', createdAt: new Date('2024-08-21T10:00:00'), completed: true },
        { id: 2, name: 'Criar endpoint para cadastro de tarefas', label: 'backend', createdAt: new Date('2024-08-21T11:00:00'), completed: false },
        { id: 3, name: 'Implementar tela de listagem de tarefas', label: 'frontend', createdAt: new Date('2024-08-21T12:00:00'), completed: false },
    ];

    /**
     * Formata um objeto Date para o formato "dd/mm/yyyy".
     * @param {Date} date - O objeto de data a ser formatado.
     * @returns {string} - A data formatada.
     */
    const formatDate = (date) => {
        if (!(date instanceof Date)) return '';
        return date.toLocaleDateString('pt-BR');
    };

    /**
     * Renderiza a lista de tarefas na tela a partir do array 'tasks'.
     */
    const renderTasks = () => {
        taskList.innerHTML = '';

        tasks.forEach(task => {
            // 1. Cria os elementos principais
            const taskItem = document.createElement('article');
            taskItem.classList.add('task-item');
            taskItem.dataset.id = task.id;

            const taskDetails = document.createElement('div');
            taskDetails.classList.add('task-details');

            const taskHeader = document.createElement('div');
            taskHeader.classList.add('task-header');

            const taskName = document.createElement('p');
            taskName.classList.add('task-name');
            taskName.textContent = task.name;

            const taskDate = document.createElement('p');
            taskDate.classList.add('task-date');
            taskDate.textContent = `Criado em: ${formatDate(task.createdAt)}`;

            const taskActions = document.createElement('div');
            taskActions.classList.add('task-actions');

            const completeButton = document.createElement('button');
            completeButton.classList.add('complete-btn');
            completeButton.textContent = 'Concluir';

            const checkIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            checkIcon.setAttribute('class', 'check-icon');
            checkIcon.setAttribute('viewBox', '0 0 24 24');
            checkIcon.innerHTML = `<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>`;

            // 2. Monta a estrutura do card
            taskHeader.appendChild(taskName);

            // Adiciona a etiqueta (label) apenas se ela existir
            if (task.label) {
                const taskLabel = document.createElement('span');
                taskLabel.classList.add('task-label');
                taskLabel.textContent = task.label;
                taskHeader.appendChild(taskLabel);
            }

            taskDetails.appendChild(taskHeader);
            taskDetails.appendChild(taskDate);

            taskActions.appendChild(completeButton);
            taskActions.appendChild(checkIcon);

            taskItem.appendChild(taskDetails);
            taskItem.appendChild(taskActions);

            // 3. Aplica o estado de 'concluído'
            if (task.completed) {
                taskItem.classList.add('completed');
            }

            // 4. Adiciona o card completo à lista
            taskList.appendChild(taskItem);
        });

        updateTaskSummary();
    };


     //Atualiza o resumo de tarefas concluídas no rodapé.
    
    const updateTaskSummary = () => {
        const completedCount = tasks.filter(task => task.completed).length;
        if (completedCount === 1) {
            completedTasksSummary.textContent = '1 tarefa concluída';
        } else {
            completedTasksSummary.textContent = `${completedCount} tarefas concluídas`;
        }
    };

    /**
     * Adiciona uma nova tarefa.
     * @param {string} 
     * @param {string}
     */
    const addTask = (taskName, labelName) => {
        if (taskName.trim() === '') return;

        const newTask = {
            id: Date.now(),
            name: taskName,
            label: labelName.trim(),
            createdAt: new Date(),
            completed: false
        };

        tasks.unshift(newTask); // Adiciona no início do array para a nova tarefa aparecer no topo
        renderTasks();
    };

    /**
     * Alterna o estado 'completed' de uma tarefa.
     * @param {number} taskId - O ID da tarefa.
     */
    const toggleTaskComplete = (taskId) => {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            renderTasks();
        }
    };


    taskForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const taskName = taskInput.value;
        const labelName = labelInput.value;
        addTask(taskName, labelName);
        taskForm.reset(); 
        taskInput.focus();
    });

    taskList.addEventListener('click', (event) => {
        if (event.target.classList.contains('complete-btn')) {
            const taskItem = event.target.closest('.task-item');
            if (taskItem) {
                const taskId = Number(taskItem.dataset.id);
                toggleTaskComplete(taskId);
            }
        }
    });

    // CHAMADA DA FUNÇÃO DE RENDERIZAÇÃO INICIAL
    renderTasks();
});