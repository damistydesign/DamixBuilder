import { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import InputSection from './components/InputSection/InputSection'
import OutputSection from './components/OutputSection/OutputSection'
import Footer from './components/Footer/Footer'
import useLocalStorage from './hooks/useLocalStorage'
import './App.css'

function App() {
  const [darkMode, setDarkMode, , clearDarkMode] = useLocalStorage('darkMode', false)
  const [primaryColor, setPrimaryColor, , clearPrimaryColor] = useLocalStorage(
    'primaryColor', 
    import.meta.env.VITE_PRIMARY_COLOR || '#6e45e2'
  )
  const [htmlCode, setHtmlCode] = useState('')
  const [history, setHistory, addToHistory, clearHistory] = useLocalStorage('damixHistory', [])
  const [prompt, setPrompt] = useState('')

  useEffect(() => {
    // Aplicar tema
    document.body.classList.toggle('dark-theme', darkMode)
    document.body.classList.toggle('light-theme', !darkMode)
    
    // Aplicar color primario
    document.documentElement.style.setProperty('--primary', primaryColor)
    document.documentElement.style.setProperty('--primary-hover', adjustColor(primaryColor, 20))
  }, [darkMode, primaryColor])

  const adjustColor = (color, amount) => {
    let r = parseInt(color.substring(1, 3), 16)
    let g = parseInt(color.substring(3, 5), 16)
    let b = parseInt(color.substring(5, 7), 16)
    
    r = Math.min(255, r + amount)
    g = Math.min(255, g + amount)
    b = Math.min(255, b + amount)
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const updatePrimaryColor = (color) => {
    setPrimaryColor(color)
  }

  const handleAddToHistory = (newItem) => {
    addToHistory(newItem)
  }

  // Función para resetear todas las preferencias
  const resetPreferences = () => {
    clearDarkMode()
    clearPrimaryColor()
    clearHistory()
    setDarkMode(false)
    setPrimaryColor(import.meta.env.VITE_PRIMARY_COLOR || '#6e45e2')
    setHtmlCode('')
    setPrompt('')
  }

  return (
    <div className="app">
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        onReset={resetPreferences}
      />
      
      <div className="container">
        <InputSection 
          prompt={prompt}
          setPrompt={setPrompt}
          addToHistory={handleAddToHistory}
          setHtmlCode={setHtmlCode}
          primaryColor={primaryColor}
          updatePrimaryColor={updatePrimaryColor}
          history={history}
        />
        
        <OutputSection 
          htmlCode={htmlCode}
          setHtmlCode={setHtmlCode}
          prompt={prompt}
        />
      </div>
      
      <Footer />
    </div>
  )
}

export default App