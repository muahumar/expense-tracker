export default function FilterBar({ category, onCategory, search, onSearch }) {
  return (
    <div className="row">
      <input placeholder="Search by title" value={search} onChange={(e) => onSearch(e.target.value)} />
      <select value={category} onChange={(e) => onCategory(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
    </div>
  );
}
