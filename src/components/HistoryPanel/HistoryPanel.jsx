import './HistoryPanel.css'

const HistoryPanel = ({ history, onSelectItem, onClose }) => {
  return (
    <div className="history-panel">
      <div className="history-header">
        <h3><i className="fas fa-history"></i> Historial de Generaciones</h3>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      <ul id="historyList">
        {history.slice().reverse().map((item, index) => (
          <li 
            key={index} 
            onClick={() => onSelectItem(item)}
            title={item.prompt}
          >
            {item.prompt.substring(0, 100)}{item.prompt.length > 100 ? "..." : ""}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HistoryPanel