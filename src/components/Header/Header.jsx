import './Header.css'

const Header = ({ darkMode, toggleDarkMode, onReset }) => {
  return (
    <header>
      <h1>{import.meta.env.VITE_APP_TITLE}<span>Builder</span></h1>
      <p>{import.meta.env.VITE_APP_DESCRIPTION}</p>
      <div className="header-controls">
        <div className="theme-toggle">
          <button id="themeBtn" onClick={toggleDarkMode}>
            <i className={darkMode ? 'fas fa-sun' : 'fas fa-moon'}></i>
          </button>
        </div>
        <button 
          className="reset-btn" 
          onClick={onReset}
          title="Restablecer preferencias"
        >
          <i className="fas fa-undo"></i>
        </button>
      </div>
    </header>
  )
}

export default Header