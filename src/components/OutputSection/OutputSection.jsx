import { useState } from 'react'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import './OutputSection.css'

const OutputSection = ({ htmlCode, setHtmlCode, prompt }) => {
  const [copySuccess, setCopySuccess] = useState(false)

  const copyToClipboard = () => {
    if (!htmlCode || htmlCode === "Generando código... ⚡") return

    navigator.clipboard.writeText(htmlCode).then(() => {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    })
  }

  const downloadHTML = () => {
    if (!htmlCode || htmlCode === "Generando código... ⚡") return

    const blob = new Blob([htmlCode], { type: "text/html" })
    saveAs(blob, "sitio-damix.html")
  }

  const exportProject = () => {
    if (!htmlCode || htmlCode === "Generando código... ⚡") return

    const zip = new JSZip()
    
    // Archivo HTML principal
    zip.file("index.html", htmlCode)
    
    // Archivo CSS
    zip.file("styles.css", `/* Estilos generados por DamixBuilder */
body {
  font-family: 'Segoe UI', system-ui;
}

/* Agrega tus estilos personalizados aquí */`)
    
    // Archivo JS
    zip.file("scripts.js", `/* Scripts generados por DamixBuilder */
console.log('Hola desde DamixBuilder!');

/* Agrega tus scripts personalizados aquí */`)
    
    // Generar ZIP
    zip.generateAsync({ type: "blob" }).then(content => {
      saveAs(content, "proyecto-damix.zip")
    })
  }

  const updatePreview = (code) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
          <script src="https://cdn.tailwindcss.com"><\/script>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
              body { font-family: 'Segoe UI', system-ui; }
              ${code.includes("<style>") ? "" : "/* CSS inline */"}
          </style>
      </head>
      <body>
          ${code}
      </body>
      </html>
    `
  }

  return (
    <div className="output-section">
      <div className="code-container">
        <div className="action-buttons">
          <button id="copyBtn" className="action-btn" title="Copiar código" onClick={copyToClipboard}>
            <i className={copySuccess ? "fas fa-check" : "far fa-copy"}></i>
          </button>
          <button id="downloadBtn" className="action-btn" title="Descargar HTML" onClick={downloadHTML}>
            <i className="fas fa-download"></i>
          </button>
          <button id="exportProjectBtn" className="action-btn" title="Exportar proyecto completo" onClick={exportProject}>
            <i className="fa-solid fa-folder"></i>
          </button>
        </div>
        <textarea 
          id="htmlOutput" 
          spellCheck="false" 
          value={htmlCode} 
          onChange={(e) => setHtmlCode(e.target.value)}
        />
      </div>
      <div className="preview-container">
        <iframe 
          id="livePreview" 
          srcDoc={updatePreview(htmlCode)} 
          title="Vista previa"
        />
      </div>
    </div>
  )
}

export default OutputSection