export default function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <article className="card">
      <h3>{expense.title}</h3>
      <p><b className={expense.type}>{expense.type}: Rs {expense.amount.toLocaleString()}</b></p>
      <p>{expense.category} · {expense.date}</p>
      <div className="row">
        <button className="secondary" onClick={() => onEdit(expense)}>Edit</button>
        <button className="danger" onClick={() => onDelete(expense)}>Delete</button>
      </div>
    </article>
  );
}
