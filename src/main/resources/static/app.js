
const API_URL = "/api/transactions";

const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

// 거래 내역 조회
async function loadTransactions() {
    const response = await fetch(API_URL);
    const transactions = await response.json();

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {
        const item = document.createElement("div");

        item.className = "transaction-item";

        item.innerHTML = `
            <div>
                <strong>${transaction.description}</strong>
                <p>${transaction.category} / ${transaction.transactionDate}</p>
            </div>
            <strong>
                ${Number(transaction.amount).toLocaleString()}원
            </strong>
            <button onclick="deleteTransaction(${transaction.id})">
                삭제
            </button>
        `;

        transactionList.appendChild(item);
    });
}

// 거래 등록
form.onsubmit = async function(event) {
    event.preventDefault();

    const data = {
        type: document.getElementById("type").value,
        category: document.getElementById("category").value,
        amount: Number(document.getElementById("amount").value),
        description: document.getElementById("description").value,
        transactionDate: document.getElementById("transactionDate").value
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        alert("거래가 등록되었습니다.");
        form.reset();
        loadTransactions();
    } else {
        alert("거래 등록에 실패했습니다.");
    }
};

// 거래 삭제
async function deleteTransaction(id) {
    const response = await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });

    if (response.ok) {
        loadTransactions();
    } else {
        alert("삭제에 실패했습니다.");
    }
}

// 처음 실행
loadTransactions();
