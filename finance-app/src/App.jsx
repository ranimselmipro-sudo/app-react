import { useState } from "react";

function App() {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [transactions, setTransactions] = useState([
    { desc: "Salaire", amount: 2500, type: "income", date: "2026-01-01" },
    { desc: "Courses", amount: 120.5, type: "expense", date: "2026-01-03" },
    { desc: "Internet", amount: 35, type: "expense", date: "2026-01-05" },
  ]);

  const addTransaction = () => {
    if (!desc || !amount) return;

    setTransactions([
      ...transactions,
      {
        desc,
        amount: Number(amount),
        type,
        date: new Date().toISOString().split("T")[0],
      },
    ]);

    setDesc("");
    setAmount("");
  };

  const removeTransaction = (index) => {
    setTransactions(transactions.filter((_, i) => i !== index));
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <div className="app">
      <h1>Personal Finance Tracker</h1>
      <p className="subtitle">
        Clean, private & responsive — demo data included
      </p>

      {/* DASHBOARD */}
      <div className="cards">
        <div className="card">
          <span>Balance</span>
          <h2>{balance.toFixed(2)} TND</h2>
        </div>
        <div className="card">
          <span>Income</span>
          <h2 className="green">{income.toFixed(2)} TND</h2>
        </div>
        <div className="card">
          <span>Expenses</span>
          <h2 className="red">{expenses.toFixed(2)} TND</h2>
        </div>
      </div>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button onClick={addTransaction}>Add</button>
      </div>

      {/* TRANSACTIONS */}
      <h3>Transactions</h3>
      <div className="list">
        {transactions.map((t, i) => (
          <div key={i} className="row">
            <div>
              <strong>{t.desc}</strong>
              <small>{t.date}</small>
            </div>
            <div className={t.type === "income" ? "green" : "red"}>
              {t.type === "income" ? "+" : "-"}
              {t.amount.toFixed(2)} TND
              <button onClick={() => removeTransaction(i)}>✖</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
