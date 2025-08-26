import { useState, useEffect } from 'react'
import HistoryPanel from '../HistoryPanel/HistoryPanel'
import { generateHTMLCode, cleanGeneratedCode, checkAPIStatus, getAvailableModels, getApiProvider, API_PROVIDERS } from '../../utils/api'
import './InputSection.css'

const InputSection = ({ 
  prompt, 
  setPrompt, 
  addToHistory, 
  setHtmlCode, 
  primaryColor, 
  updatePrimaryColor, 
  history 
}) => {
  const [selectedModel, setSelectedModel] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [apiStatus, setApiStatus] = useState(null)
  const [apiProvider, setApiProvider] = useState('')
  const [availableModels, setAvailableModels] = useState({})

  // Cargar modelos disponibles y verificar estado de la API
  useEffect(() => {
    const initializeApi = async () => {
      const provider = getApiProvider()
      setApiProvider(provider)
      
      const models = getAvailableModels()
      setAvailableModels(models)
      
      // Establecer el primer modelo como seleccionado por defecto
      if (Object.keys(models).length > 0 && !selectedModel) {
        setSelectedModel(Object.keys(models)[0])
      }
      
      // Verificar estado de la API
      const isAvailable = await checkAPIStatus()
      setApiStatus(isAvailable)
    }
    
    initializeApi()
  }, [])

  const handleGenerateCode = async () => {
    if (!prompt.trim() || isGenerating) return

    try {
      setIsGenerating(true)
      setHtmlCode("Generando código... ⚡")
      
      const generatedCode = await generateHTMLCode(selectedModel, prompt)
      const cleanCode = cleanGeneratedCode(generatedCode)

      setHtmlCode(cleanCode)
      
      addToHistory({
        prompt,
        code: cleanCode,
        timestamp: new Date().toISOString(),
        model: selectedModel,
        provider: apiProvider
      })
    } catch (error) {
      console.error("Error:", error)
      setHtmlCode(`Error: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey) {
      e.preventDefault()
      handleGenerateCode()
    }
  }

  return (
    <div className="input-section">
      <textarea 
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Describe tu sitio web... Ej: 'Landing page para un café con menú, horarios y formulario de contacto'"
        disabled={isGenerating}
      />
      
      {/* Información del proveedor y estado de la API */}
      <div className="api-info">
        <div className={`api-status ${apiStatus ? 'online' : 'offline'}`}>
          <i className={`fas ${apiStatus ? 'fa-check-circle' : 'fa-exclamation-triangle'}`}></i>
          {apiStatus ? ` ${apiProvider} conectado` : ` ${apiProvider} no detectado`}
        </div>
        <div className="api-provider">
          Proveedor: {apiProvider}
        </div>
      </div>
      
      <div className="controls">
        <div className="control-group">
          <select 
            value={selectedModel} 
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={isGenerating || Object.keys(availableModels).length === 0}
          >
            {Object.keys(availableModels).map(modelKey => (
              <option key={modelKey} value={modelKey}>
                {modelKey}
              </option>
            ))}
          </select>
          <button 
            id="generateBtn" 
            className={`pulse ${isGenerating ? 'generating' : ''}`} 
            onClick={handleGenerateCode}
            disabled={isGenerating || apiStatus === false}
            title={apiStatus === false ? 'Conecta la API primero' : 'Generar código'}
          >
            <i className="fas fa-bolt"></i> {isGenerating ? 'Generando...' : 'Generar'}
          </button>
          <button 
            id="historyBtn" 
            className="action-btn" 
            title="Historial"
            onClick={() => setShowHistory(!showHistory)}
            disabled={isGenerating}
          >
            <i className="fa-solid fa-clock-rotate-left"></i>
          </button>
          <input 
            type="color" 
            id="colorPicker" 
            value={primaryColor} 
            onChange={(e) => updatePrimaryColor(e.target.value)}
            title="Cambiar color primario" 
            disabled={isGenerating}
          />
        </div>
      </div>
      
      {showHistory && (
        <HistoryPanel 
          history={history}
          onSelectItem={(item) => {
            setHtmlCode(item.code)
            setShowHistory(false)
          }}
          onClose={() => setShowHistory(false)}
        />
      )}
      
      <div className="warning">
        <i className="fas fa-exclamation-triangle"></i> El aviso sobre Tailwind es normal en desarrollo. 
        Para producción, instala Tailwind CSS como PostCSS plugin.
      </div>
    </div>
  )
}

export default InputSection