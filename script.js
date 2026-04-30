let points = 0;

function addTask() {
    const input = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    
    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${input.value}</span>
        <button class="done-btn" onclick="completeTask(this)">تم الإنجاز ✅</button>
    `;
    
    taskList.appendChild(li);
    input.value = "";
}

function completeTask(button) {
    points += 10; // زيادة النقاط عند إنهاء المهمة
    updatePoints();
    button.parentElement.remove();
    alert("أحسنت! حصلت على 10 نقاط ⭐");
}

function buyReward(cost) {
    if (points >= cost) {
        points -= cost;
        updatePoints();
        alert("استمتع بمكافأتك! تم خصم النقاط.");
    } else {
        alert("نقاطك لا تكفي.. استمر في العمل! 💪");
    }
}

function updatePoints() {
    document.getElementById('points').innerText = points;
}