let balance = 0;
let income = 0;
let expense = 0;

const API_URL =
  "https://crudcrud.com/api/83650db477e44b11ad9c9802e884ebe5/tracker";

// FORM SUBMIT
document
  .getElementById("expense-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("expense-name");
    const amountInput = document.getElementById("expense-amount");

    const name = nameInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if (!name || isNaN(amount)) {
      alert("Please enter valid details");
      return;
    }

    const transaction = {
      name,
      amount: Math.abs(amount),
      type: amount > 0 ? "income" : "expense",
    };

    axios
      .post(API_URL, transaction)
      .then(() => {
        fetchTransactions();
        nameInput.value = "";
        amountInput.value = "";
      })
      .catch((error) => alert(error));
  });

// FETCH TRANSACTIONS
function fetchTransactions() {
  const tableBody = document.querySelector("#expense-table tbody");
  tableBody.innerHTML = "";

  balance = 0;
  income = 0;
  expense = 0;

  axios
    .get(API_URL)
    .then((response) => {
      response.data.forEach(displayTransaction);
      updateDisplay();
    })
    .catch((error) => alert(error));
}

// DISPLAY TRANSACTION
function displayTransaction(transaction) {
  const tableBody = document.querySelector("#expense-table tbody");
  const row = tableBody.insertRow();

  row.dataset.id = transaction._id;

  row.insertCell(0).textContent = transaction.name;
  row.insertCell(1).textContent =
    `${transaction.type === "income" ? "+" : "-"}₹${transaction.amount.toFixed(2)}`;

  const actionCell = row.insertCell(2);
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", () => deleteTransaction(transaction._id));

  actionCell.appendChild(deleteBtn);

  if (transaction.type === "income") {
    income += transaction.amount;
    balance += transaction.amount;
  } else {
    expense += transaction.amount;
    balance -= transaction.amount;
  }
}

// DELETE TRANSACTION
function deleteTransaction(id) {
  axios
    .delete(`${API_URL}/${id}`)
    .then(fetchTransactions)
    .catch((error) => alert(error));
}

// UPDATE UI
function updateDisplay() {
  document.getElementById("balance").textContent = `₹${balance.toFixed(2)}`;
  document.getElementById("addIncome").textContent = `+₹${income.toFixed(2)}`;
  document.getElementById("addExpense").textContent = `-₹${expense.toFixed(2)}`;
}

// LOAD DATA ON PAGE LOAD
fetchTransactions();
