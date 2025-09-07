let tasks = [];

// ページ読み込み時に保存データを読み込み
window.onload = function() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
    renderTasks();
  }
};

// タスク追加
function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task === "") return;

  tasks.push({ text: task, done: false });
  saveTasks();
  renderTasks();

  input.value = "";
}

// タスク削除
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// タスク完了切り替え
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

// 画面に表示
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="${task.done ? 'done' : ''}" onclick="toggleTask(${index})">
        ${task.text}
      </span>
      <button onclick="deleteTask(${index})">削除</button>
    `;
    list.appendChild(li);
  });
}

// ローカルストレージ保存
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
