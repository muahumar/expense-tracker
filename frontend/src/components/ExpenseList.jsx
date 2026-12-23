import ExpenseCard from './ExpenseCard.jsx';

export default function ExpenseList({ expenses, ...actions }) {
  if (expenses.length === 0) return <p>No records found.</p>;
  return (
    <section className="grid">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} {...actions} />
      ))}
    </section>
  );
}
