
const API_URL = "/api/transactions";
let editingId = null;

const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

// 금액을 원화 형식으로 변환
function formatMoney(amount) {
    return Number(amount).toLocaleString("ko-KR") + "원";
}

// 거래 내역 조회
async function loadTransactions() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("거래 내역을 불러오지 못했습니다.");
        }

        const transactions = await response.json();

        // 통계 계산
        calculateSummary(transactions);

        // 거래 내역 화면에 표시
        transactionList.innerHTML = "";

        if (transactions.length === 0) {
            transactionList.innerHTML =
                '<p class="empty-message">아직 등록된 거래가 없습니다.</p>';
            return;
        }

        transactions.forEach(function(transaction) {
            const item = document.createElement("div");
            item.className = "transaction-item";

            const isIncome = transaction.type === "INCOME";
            const typeText = isIncome ? "수입" : "지출";
            const amountSign = isIncome ? "+" : "-";
            const amountClass = isIncome ? "income-text" : "expense-text";

            const info = document.createElement("div");
            info.className = "transaction-info";

            const description = document.createElement("strong");
            description.textContent = transaction.description;

            const detail = document.createElement("p");
            detail.textContent =
                typeText + " · " +
                transaction.category + " · " +
                transaction.transactionDate;

            info.appendChild(description);
            info.appendChild(detail);

            const amount = document.createElement("strong");
            amount.className = "transaction-amount " + amountClass;
            amount.textContent =
                amountSign + formatMoney(transaction.amount);

            // 수정 버튼
            const editButton = document.createElement("button");
            editButton.className = "edit-button";
            editButton.textContent = "수정";

            editButton.onclick = function() {
                editTransaction(transaction);
            };

// 삭제 버튼
            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-button";
            deleteButton.textContent = "삭제";

            deleteButton.onclick = function() {
                deleteTransaction(transaction.id);
            };

// 화면에 추가
            item.appendChild(info);
            item.appendChild(amount);
            item.appendChild(editButton);
            item.appendChild(deleteButton);

            transactionList.appendChild(item);
        });

    } catch (error) {
        console.error(error);
        alert("거래 내역을 불러오지 못했습니다.");
    }
}

// 총수입, 총지출, 잔액 계산
function calculateSummary(transactions) {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {
        const amount = Number(transaction.amount);

        if (transaction.type === "INCOME") {
            totalIncome += amount;
        } else if (transaction.type === "EXPENSE") {
            totalExpense += amount;
        }
    });

    const balance = totalIncome - totalExpense;

    document.getElementById("total-income").textContent =
        formatMoney(totalIncome);

    document.getElementById("total-expense").textContent =
        formatMoney(totalExpense);

    document.getElementById("total-balance").textContent =
        formatMoney(balance);
}

// 거래 등록
// 거래 등록 및 수정
form.onsubmit = async function(event) {
    event.preventDefault();

    const data = {
        type: document.getElementById("type").value,
        category: document.getElementById("category").value,
        amount: Number(document.getElementById("amount").value),
        description: document.getElementById("description").value,
        transactionDate: document.getElementById("transactionDate").value
    };

    const url = editingId
        ? API_URL + "/" + editingId
        : API_URL;

    const method = editingId ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert(editingId ? "거래가 수정되었습니다." : "거래가 등록되었습니다.");

            editingId = null;
            form.reset();

            const submitButton = form.querySelector('button[type="submit"]');
            submitButton.textContent = "등록";

            loadTransactions();
        } else {
            alert("저장에 실패했습니다.");
        }

    } catch (error) {
        console.error(error);
        alert("서버와 통신할 수 없습니다.");
    }
};

// 거래 수정
function editTransaction(transaction) {
    editingId = transaction.id;

    document.getElementById("type").value = transaction.type;
    document.getElementById("category").value = transaction.category;
    document.getElementById("amount").value = transaction.amount;
    document.getElementById("description").value = transaction.description;
    document.getElementById("transactionDate").value =
        transaction.transactionDate;

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.textContent = "수정 완료";

    window.scrollTo(0, 0);
}

// 거래 삭제
async function deleteTransaction(id) {
    const confirmDelete = confirm("정말 삭제하시겠습니까?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        if (response.ok) {
            alert("거래가 삭제되었습니다.");
            loadTransactions();
        } else {
            alert("삭제에 실패했습니다.");
        }

    } catch (error) {
        console.error(error);
        alert("서버와 통신할 수 없습니다.");
    }
}

const editButton = document.createElement("button");
editButton.className = "edit-button";
editButton.textContent = "수정";

editButton.onclick = function() {
    editTransaction(transaction);
};

item.appendChild(editButton);

// 처음 실행
loadTransactions();
