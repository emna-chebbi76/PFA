import { useState } from 'react'
import '../styles/PdfUploadZone.css'

export default function PdfUploadZone({ onFileSelect, isLoading }) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === 'application/pdf') {
        onFileSelect(file)
      } else {
        alert('Veuillez déposer un fichier PDF')
      }
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.type === 'application/pdf') {
        onFileSelect(file)
      } else {
        alert('Veuillez sélectionner un fichier PDF')
      }
    }
  }

  return (
    <div className="pdf-upload-container">
      <div className="upload-header">
        <h1>Importer une Offre de Projet</h1>
        <p>Déposez votre fichier PDF ou cliquez pour sélectionner</p>
      </div>

      <form
        className={`upload-zone ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <label htmlFor="file-upload" className="upload-label">
          <div className="upload-icon">📄</div>
          <div className="upload-text">
            <p className="main-text">Déposez votre PDF ici</p>
            <p className="sub-text">ou cliquez pour parcourir</p>
          </div>
          <input
            id="file-upload"
            type="file"
            accept=".pdf"
            onChange={handleChange}
            disabled={isLoading}
          />
        </label>
      </form>

      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Traitement du PDF en cours...</p>
        </div>
      )}
    </div>
  )
}
