export default function Summary({ expenses }) {
  const total = (type) =>
    expenses.filter((e) => e.type === type).reduce((sum, e) => sum + e.amount, 0);
  const income = total('Income');
  const expense = total('Expense');

  const cards = [
    ['Total Income', income, 'Income'],
    ['Total Expense', expense, 'Expense'],
    ['Balance', income - expense, income >= expense ? 'Income' : 'Expense'],
  ];

  return (
    <section className="summary">
      {cards.map(([label, value, color]) => (
        <div className="card" key={label}>
          {label}
          <strong className={color}>Rs {value.toLocaleString()}</strong>
        </div>
      ))}
    </section>
  );
}
