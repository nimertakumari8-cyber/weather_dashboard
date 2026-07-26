function SearchHistory({ history, onSelectCity }) {
  if (!history || history.length === 0) {
    return <p className="no-history">No recent searches yet.</p>;
  }

  return (
    <div className="search-history">
      <h3>Recent Searches</h3>
      <ul>
        {history.map((item) => (
          <li key={item.id} onClick={() => onSelectCity(item.city)}>
            <span>{item.city}, {item.country}</span>
            <span className="history-temp">{parseFloat(item.temperature).toFixed(1)}°C</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchHistory;