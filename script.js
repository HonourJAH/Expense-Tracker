"use strict";

const balance = document.getElementById("balance");
const incomeAmount = document.getElementById("incomeAmount");
const expenseAmount = document.getElementById("expenseAmount");

const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");

const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Initialize app
init();

function init() {
  transactionList.innerHTML = "";

  transactions.forEach(addTransactionDOM);
  updateValues();
}

// Add transaction
addBtn.addEventListener("click", function () {
  const text = textInput.value.trim();
  const amount = +amountInput.value;

  if (!text || !amount) {
    alert("Please enter description and amount");
    return;
  }

  const transaction = {
    id: Date.now(),
    text,
    amount,
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();

  textInput.value = "";
  amountInput.value = "";
});

// Add transaction to DOM
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "expense" : "income");

  item.innerHTML = `
    ${transaction.text}: 
    <span>${sign}$${Math.abs(transaction.amount)}</span>
    <button onclick="removeTransaction(${transaction.id})">x</button>
  `;

  transactionList.appendChild(item);
}

// Update balance, income, expense
function updateValues() {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, item) => acc + item, 0);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  balance.textContent = `$${total.toFixed(2)}`;
  incomeAmount.textContent = `$${income.toFixed(2)}`;
  expenseAmount.textContent = `$${Math.abs(expense).toFixed(2)}`;
}

// Remove transaction
function removeTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);

  updateLocalStorage();
  init();
}

// Save to localStorage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}
