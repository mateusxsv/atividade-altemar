// Selecionando elementos do DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');
const pendingTasksSpan = document.getElementById('pendingTasks');
// Array para armazenar as tarefas
let tasks = [];
// Função para adicionar uma nova tarefa
function addTask() {
const taskText = taskInput.value.trim();
if (taskText === '') {
alert('Por favor, digite uma tarefa!');
return;
}
// Criar objeto da tarefa
const task = {
id: Date.now(), // ID único baseado no timestamp
text: taskText,
completed: false
};
// Adicionar ao array
tasks.push(task);
// Limpar o campo de entrada
taskInput.value = '';
// Atualizar a interface
renderTasks();
updateStats();
}
// Função para renderizar as tarefas na lista
function renderTasks() {
// Limpar a lista
taskList.innerHTML = '';
// Adicionar cada tarefa à lista
tasks.forEach(task => {
const li = document.createElement('li');
// Checkbox para marcar como concluída
const checkbox = document.createElement('input');
checkbox.type = 'checkbox';
checkbox.checked = task.completed;
checkbox.addEventListener('change', () => toggleTask(task.id)
);
// Texto da tarefa
const taskText = document.createElement('span');
taskText.className = 'task-text';
taskText.textContent = task.text;
if (task.completed) {
taskText.classList.add('completed');
}
// Botão para excluir
const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Excluir';
deleteBtn.className = 'delete-btn';
deleteBtn.addEventListener('click', () => deleteTask(task.id)
);
// Montar o elemento da lista
li.appendChild(checkbox);
li.appendChild(taskText);
li.appendChild(deleteBtn);
// Adicionar à lista
taskList.appendChild(li);
});
}
// Função para alternar o status de conclusão de uma tarefa
function toggleTask(taskId) {
tasks = tasks.map(task => {
if (task.id === taskId) {
return { ...task, completed: !task.completed };
}
return task;
});
renderTasks();
updateStats();
}
// Função para excluir uma tarefa
function deleteTask(taskId) {
tasks = tasks.filter(task => task.id !== taskId);
renderTasks();
updateStats();
}
// Função para atualizar as estatísticas
function updateStats() {
const total = tasks.length;
const completed = tasks.filter(task => task.completed).length;
const pending = total - completed;
totalTasksSpan.textContent = `Total: ${total}`;
completedTasksSpan.textContent = `Concluídas: ${completed}`;
pendingTasksSpan.textContent = `Pendentes: ${pending}`;
}
// Event Listeners
addBtn.addEventListener('click', addTask);

// Permitir adicionar tarefa pressionando Enter
taskInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') {
addTask();
}
});
// Inicializar a interface
updateStats();