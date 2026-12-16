
const API_URL = "/api/transactions";
const AUTH_URL = "/api/auth";

let editingId = null;

const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

// 화면 표시
function showLoggedIn(username) {
    document.getElementById("auth-section").hidden = true;
    document.getElementById("user-section").hidden = false;
    document.getElementById("moneylog-section").hidden = false;

    document.getElementById("welcome-message").textContent =
        username + "님, 환영합니다.";

    loadTransactions();
}

// 로그아웃 상태 화면
function showLoggedOut() {
    document.getElementById("auth-section").hidden = false;
    document.getElementById("user-section").hidden = true;
    document.getElementById("moneylog-section").hidden = true;

    document.getElementById("login-view").hidden = false;
    document.getElementById("register-view").hidden = true;

    transactionList.innerHTML = "";
}

// 회원가입 화면
function showRegister() {
    document.getElementById("login-view").hidden = true;
    document.getElementById("register-view").hidden = false;
}

// 로그인 화면
function showLogin() {
    document.getElementById("register-view").hidden = true;
    document.getElementById("login-view").hidden = false;
}

// 서버 오류 메시지 처리
async function getErrorMessage(response) {
    const text = await response.text();

    try {
        const data = JSON.parse(text);
        return data.message || data.detail || data.error || text;
    } catch {
        return text || "요청 처리에 실패했습니다.";
    }
}

// 금액 원화 형식으로 변환
function formatMoney(amount) {
    return Number(amount).toLocaleString("ko-KR") + "원";
}

// 회원가입
document.getElementById("register-form").onsubmit =
    async function(event) {

        event.preventDefault();

        const data = {
            name: document.getElementById("register-name").value,
            username: document.getElementById("register-username").value,
            password: document.getElementById("register-password").value
        };

        try {
            const response = await fetch(AUTH_URL + "/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert("회원가입이 완료되었습니다.");

                document.getElementById("register-form").reset();

                document.getElementById("login-username").value =
                    data.username;

                showLogin();

            } else {
                alert(await getErrorMessage(response));
            }

        } catch (error) {
            console.error(error);
            alert("서버와 연결할 수 없습니다.");
        }
    };

// 로그인
document.getElementById("login-form").onsubmit =
    async function(event) {

        event.preventDefault();

        const username =
            document.getElementById("login-username").value;

        const password =
            document.getElementById("login-password").value;

        const data = {
            username: username,
            password: password
        };

        try {
            const response = await fetch(AUTH_URL + "/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert("로그인되었습니다.");

                document.getElementById("login-form").reset();

                showLoggedIn(username);

            } else {
                alert(await getErrorMessage(response));
            }

        } catch (error) {
            console.error(error);
            alert("서버와 연결할 수 없습니다.");
        }
    };

// 로그아웃
async function logout() {
    const confirmLogout = confirm("로그아웃하시겠습니까?");

    if (!confirmLogout) {
        return;
    }

    try {
        const response = await fetch(AUTH_URL + "/logout", {
            method: "POST"
        });

        if (response.ok) {
            alert("로그아웃되었습니다.");

            editingId = null;
            showLoggedOut();

        } else {
            alert("로그아웃에 실패했습니다.");
        }

    } catch (error) {
        console.error(error);
        alert("서버와 연결할 수 없습니다.");
    }
}

// 거래 내역 조회
async function loadTransactions() {
    try {
        const response = await fetch(API_URL);

        if (response.status === 401 || response.status === 403) {
            alert("로그인이 필요합니다.");
            showLoggedOut();
            return;
        }

        if (!response.ok) {
            throw new Error("거래 내역을 불러오지 못했습니다.");
        }

        const transactions = await response.json();

        calculateSummary(transactions);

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
            const amountClass = isIncome
                ? "income-text"
                : "expense-text";

            // 거래 정보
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

            // 거래 금액
            const amount = document.createElement("strong");
            amount.className =
                "transaction-amount " + amountClass;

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

// 수입, 지출, 잔액 계산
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

// 거래 등록 및 수정
form.onsubmit = async function(event) {

    event.preventDefault();

    const data = {
        type: document.getElementById("type").value,
        category: document.getElementById("category").value,
        amount: Number(document.getElementById("amount").value),
        description: document.getElementById("description").value,
        transactionDate:
        document.getElementById("transactionDate").value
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

        if (response.status === 401 || response.status === 403) {
            alert("로그인이 필요합니다.");
            showLoggedOut();
            return;
        }

        if (response.ok) {

            alert(
                editingId
                    ? "거래가 수정되었습니다."
                    : "거래가 등록되었습니다."
            );

            editingId = null;

            form.reset();

            const submitButton =
                form.querySelector('button[type="submit"]');

            submitButton.innerHTML = '거래 등록하기 <span>→</span>';

            loadTransactions();

        } else {
            alert(await getErrorMessage(response));
        }

    } catch (error) {
        console.error(error);
        alert("서버와 통신할 수 없습니다.");
    }
};

// 거래 수정
function editTransaction(transaction) {

    editingId = transaction.id;

    document.getElementById("type").value =
        transaction.type;

    document.getElementById("category").value =
        transaction.category;

    document.getElementById("amount").value =
        transaction.amount;

    document.getElementById("description").value =
        transaction.description;

    document.getElementById("transactionDate").value =
        transaction.transactionDate;

    const submitButton =
        form.querySelector('button[type="submit"]');

    submitButton.innerHTML = '수정 완료 <span>→</span>';

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// 거래 삭제
async function deleteTransaction(id) {

    const confirmDelete =
        confirm("정말 삭제하시겠습니까?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        if (response.status === 401 || response.status === 403) {
            alert("로그인이 필요합니다.");
            showLoggedOut();
            return;
        }

        if (response.ok) {
            alert("거래가 삭제되었습니다.");

            if (editingId === id) {
                editingId = null;
                form.reset();
            }

            loadTransactions();

        } else {
            alert(await getErrorMessage(response));
        }

    } catch (error) {
        console.error(error);
        alert("서버와 통신할 수 없습니다.");
    }
}

showLoggedOut();
