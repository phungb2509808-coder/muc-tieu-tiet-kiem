let goals = [
    {
        id: 1,
        name: "Quỹ dự phòng",
        targetAmount: 10000000,
        currentAmount: 2500000
    }
];

const goalContainer = document.getElementById('goalContainer');
const goalModal = document.getElementById('goalModal');
const goalForm = document.getElementById('goalForm');

function openModal() {
    goalModal.style.display = "block";
}

function closeModal() {
    goalModal.style.display = "none";
}

goalForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('goalName').value;
    const target = parseFloat(document.getElementById('targetAmount').value);
    const current = parseFloat(document.getElementById('currentAmount').value) || 0;

    const newGoal = {
        id: Date.now(),
        name: name,
        targetAmount: target,
        currentAmount: current
    };

    goals.push(newGoal);
    renderGoals();
    goalForm.reset();
    closeModal();
});

function updateSummary() {
    let totalSaved = 0;
    let totalTarget = 0;

    goals.forEach(goal => {
        totalSaved += goal.currentAmount;
        totalTarget += goal.targetAmount;
    });

    let overallPercent = 0;
    if (totalTarget > 0) {
        overallPercent = Math.round((totalSaved / totalTarget) * 100);
        if (overallPercent > 100) overallPercent = 100;
    }

    document.getElementById('totalSaved').innerText = `${totalSaved.toLocaleString()} đ`;
    document.getElementById('totalTarget').innerText = `${totalTarget.toLocaleString()} đ`;
    document.getElementById('overallPercent').innerText = `${overallPercent}%`;
    document.getElementById('goalCountText').innerText = `${goals.length} mục tiêu`;
}

function renderGoals() {
    goalContainer.innerHTML = "";
    updateSummary();

    goals.forEach(goal => {
        let percent = Math.round((goal.currentAmount / goal.targetAmount) * 100);
        if (percent > 100) percent = 100;

        let remaining = goal.targetAmount - goal.currentAmount;
        if (remaining < 0) remaining = 0;

        const card = document.createElement('div');
        card.classList.add('goal-card');

        card.innerHTML = `
            <div class="card-top">
                <div class="card-title">
                    <div class="card-icon">🎯</div>
                    <h3>${goal.name}</h3>
                </div>
                <div class="badge-percent">${percent}%</div>
            </div>

            <div class="card-info">
                <span>Đã tiết kiệm <strong>${goal.currentAmount.toLocaleString()} đ</strong></span>
                <span>Mục tiêu <strong>${goal.targetAmount.toLocaleString()} đ</strong></span>
            </div>

            <div class="progress-container">
                <div class="progress-bar" style="width: ${percent}%;"></div>
            </div>

            <div class="card-bottom">
                <span>Còn ${remaining.toLocaleString()} đ</span>
                <div class="card-actions">
                    <span>Chưa đặt hạn</span>
                    <button class="btn-sub" onclick="updateAmount(${goal.id})">+ Cập nhật tiết kiệm</button>
                    <button class="btn-del" onclick="deleteGoal(${goal.id})">Xóa</button>
                </div>
            </div>
        `;

        goalContainer.appendChild(card);
    });
}

function updateAmount(id) {
    const input = prompt("Nhập số tiền muốn cộng thêm (VNĐ):");
    if (input !== null) {
        const amount = parseFloat(input);
        if (!isNaN(amount) && amount > 0) {
            const goal = goals.find(g => g.id === id);
            if (goal) {
                goal.currentAmount += amount;
                renderGoals();
            }
        } else {
            alert("Số tiền không hợp lệ!");
        }
    }
}

function deleteGoal(id) {
    if (confirm("Bạn có chắc chắn muốn xóa mục tiêu này?")) {
        goals = goals.filter(g => g.id !== id);
        renderGoals();
    }
}

renderGoals();