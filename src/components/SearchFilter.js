export default function SearchFilter({ search, setSearch, priority, setPriority }) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search tasks by title..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
}
