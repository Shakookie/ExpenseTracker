// ========================================
// SPENDLY - EXPENSE TRACKER
// ========================================


// ========================================
// LOAD TRANSACTIONS
// ========================================

let transactions =
    JSON.parse(
        localStorage.getItem("transactions")
    ) || [];


// ========================================
// SAVE TRANSACTIONS
// ========================================

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


// ========================================
// FORMAT CURRENCY
// ========================================

function formatCurrency(amount) {

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(amount);

}


// ========================================
// CATEGORY ICON
// ========================================

function getCategoryIcon(category) {

    const icons = {

        Food: "🍔",

        Shopping: "🛒",

        Transport: "🚗",

        Bills: "🧾",

        Entertainment: "🎬",

        Salary: "💼",

        Other: "💰"

    };

    return icons[category] || "💰";

}


// ========================================
// CALCULATE TOTALS
// ========================================

function calculateTotals() {

    let income = 0;

    let expenses = 0;


    transactions.forEach(
        transaction => {

            if (transaction.type === "income") {

                income += transaction.amount;

            } else {

                expenses += transaction.amount;

            }

        }
    );


    const balance =
        income - expenses;


    updateDashboard(
        income,
        expenses,
        balance
    );

}


// ========================================
// UPDATE DASHBOARD
// ========================================

function updateDashboard(
    income,
    expenses,
    balance
) {

    const balanceElement =
        document.getElementById("balance");

    const incomeElement =
        document.getElementById("income");

    const expenseElement =
        document.getElementById("expenses");


    if (balanceElement) {

        balanceElement.textContent =
            formatCurrency(balance);

    }


    if (incomeElement) {

        incomeElement.textContent =
            formatCurrency(income);

    }


    if (expenseElement) {

        expenseElement.textContent =
            formatCurrency(expenses);

    }


    renderTransactions();

}


// ========================================
// ADD TRANSACTION
// ========================================

function addTransaction(
    description,
    amount,
    type,
    category
) {

    const transaction = {

        id: Date.now(),

        description:
            description,

        amount:
            Number(amount),

        type:
            type,

        category:
            category,

        date:
            new Date().toLocaleDateString(
                "en-IN"
            )

    };


    transactions.push(
        transaction
    );


    saveTransactions();

    calculateTotals();

}


// ========================================
// DELETE TRANSACTION
// ========================================

function deleteTransaction(id) {

    transactions =
        transactions.filter(
            transaction =>
                transaction.id !== id
        );


    saveTransactions();

    calculateTotals();

}


// ========================================
// RENDER TRANSACTIONS
// ========================================

function renderTransactions() {

    const container =
        document.getElementById(
            "transactions"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (transactions.length === 0) {

        container.innerHTML = `

            <div class="transaction">

                <div class="transaction-left">

                    <div class="transaction-icon">
                        💰
                    </div>

                    <div>

                        <strong>
                            No transactions yet
                        </strong>

                        <div style="color:#94a3b8;">
                            Add your first transaction below
                        </div>

                    </div>

                </div>

            </div>

        `;

        return;
    }


    const recentTransactions =
        transactions
            .slice(-5)
            .reverse();


    recentTransactions.forEach(
        transaction => {

            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "transaction";


            const sign =
                transaction.type === "income"
                    ? "+"
                    : "-";


            const amountClass =
                transaction.type === "income"
                    ? "income"
                    : "expense";


            const icon =
                getCategoryIcon(
                    transaction.category
                );


            row.innerHTML = `

                <div class="transaction-left">

                    <div class="transaction-icon">
                        ${icon}
                    </div>

                    <div>

                        <strong>
                            ${escapeHtml(
                                transaction.description
                            )}
                        </strong>

                        <div style="color:#94a3b8;">
                            ${transaction.date}
                        </div>

                    </div>

                </div>


                <div
                    style="
                        display:flex;
                        align-items:center;
                        gap:10px;
                    "
                >

                    <strong class="${amountClass}">
                        ${sign}${formatCurrency(
                            transaction.amount
                        )}
                    </strong>

                    <button
                        onclick="deleteTransaction(
                            ${transaction.id}
                        )"
                        style="
                            border:0;
                            background:none;
                            color:#94a3b8;
                            font-size:18px;
                            cursor:pointer;
                        "
                        title="Delete transaction">

                        ×

                    </button>

                </div>

            `;


            container.appendChild(
                row
            );

        }
    );

}


// ========================================
// ESCAPE HTML
// ========================================

function escapeHtml(value) {

    const div =
        document.createElement("div");

    div.textContent = value;

    return div.innerHTML;

}


// ========================================
// TRANSACTION FORM
// ========================================

const transactionForm =
    document.getElementById(
        "transactionForm"
    );


if (transactionForm) {

    transactionForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const description =
                document.getElementById(
                    "description"
                ).value.trim();


            const amount =
                document.getElementById(
                    "amount"
                ).value;


            const type =
                document.getElementById(
                    "type"
                ).value;


            const category =
                document.getElementById(
                    "category"
                ).value;


            if (
                !description ||
                !amount ||
                Number(amount) <= 0
            ) {

                alert(
                    "Please enter valid transaction details."
                );

                return;

            }


            addTransaction(
                description,
                amount,
                type,
                category
            );


            transactionForm.reset();

        }
    );

}


// ========================================
// LOGIN / SIGNUP MODAL
// ========================================

const modalOverlay =
    document.getElementById(
        "modalOverlay"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


function openModal(type) {

    if (type === "login") {

        modalTitle.textContent =
            "Welcome Back";

    } else {

        modalTitle.textContent =
            "Create Account";

    }


    modalOverlay.classList.add(
        "active"
    );

}


function closeModal() {

    modalOverlay.classList.remove(
        "active"
    );

}


// ========================================
// AUTH FORM
// ========================================

const authForm =
    document.getElementById(
        "authForm"
    );


if (authForm) {

    authForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const button =
                authForm.querySelector(
                    "button"
                );


            button.textContent =
                "Success ✓";


            button.style.background =
                "#16a34a";


            setTimeout(
                function() {

                    closeModal();

                    button.textContent =
                        "Continue →";

                    button.style.background =
                        "";

                    authForm.reset();

                },
                1000
            );

        }
    );

}


// ========================================
// CLOSE MODAL BY CLICKING OUTSIDE
// ========================================

if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        function(event) {

            if (
                event.target ===
                modalOverlay
            ) {

                closeModal();

            }

        }
    );

}


// ========================================
// CLOSE MODAL WITH ESCAPE
// ========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeModal();

        }

    }
);


// ========================================
// MOBILE MENU
// ========================================

function toggleMobileMenu() {

    const nav =
        document.querySelector(
            ".nav-links"
        );


    if (
        nav.style.display ===
        "flex"
    ) {

        nav.style.display = "";

        return;

    }


    nav.style.display =
        "flex";

    nav.style.position =
        "absolute";

    nav.style.top =
        "72px";

    nav.style.left =
        "0";

    nav.style.right =
        "0";

    nav.style.background =
        "white";

    nav.style.padding =
        "20px";

    nav.style.flexDirection =
        "column";

    nav.style.borderBottom =
        "1px solid #e8edf3";

}


// ========================================
// START TRACKING BUTTON
// ========================================

function scrollToDashboard() {

    const dashboard =
        document.getElementById(
            "dashboard"
        );


    if (dashboard) {

        dashboard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}


// ========================================
// INITIALIZE APPLICATION
// ========================================

calculateTotals();


console.log(
    "Spendly Expense Tracker loaded successfully."
);

console.log(
    "Saved transactions:",
    transactions
);