import { useState } from 'react'
import '../styles/ProjectAssignment.css'

export default function ProjectAssignment({ projectData, projectManagers, onAssign, onCancel }) {
  const [selectedManagerId, setSelectedManagerId] = useState(null)
  const [notes, setNotes] = useState('')

  const selectedManager = projectManagers.find(pm => pm.id === selectedManagerId)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedManagerId) {
      alert('Veuillez sélectionner un chef de projet')
      return
    }

    onAssign({
      managerId: selectedManagerId,
      managerName: selectedManager.name,
      notes: notes,
    })
  }

  return (
    <div className="assignment-container">
      <div className="assignment-header">
        <h1>Attribution du Projet</h1>
        <p>Sélectionnez un chef de projet pour gérer ce projet</p>
      </div>

      {/* Résumé du projet */}
      <div className="project-summary">
        <div className="summary-card">
          <h3>Résumé du Projet</h3>
          <div className="summary-content">
            <div className="summary-row">
              <span className="label">Nom:</span>
              <span className="value">{projectData.name}</span>
            </div>
            <div className="summary-row">
              <span className="label">Montant:</span>
              <span className="value">{projectData.totalAmount.toFixed(2)} €</span>
            </div>
            <div className="summary-row">
              <span className="label">Articles:</span>
              <span className="value">{projectData.articles.length} articles</span>
            </div>
            <div className="summary-row">
              <span className="label">Date de création:</span>
              <span className="value">
                {new Date(projectData.createdAt).toLocaleDateString('fr-FR')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire d'attribution */}
      <form onSubmit={handleSubmit} className="assignment-form">
        <div className="form-section">
          <h3>Chefs de Projet Disponibles</h3>
          <div className="managers-grid">
            {projectManagers.map((manager) => (
              <div
                key={manager.id}
                className={`manager-card ${selectedManagerId === manager.id ? 'selected' : ''}`}
                onClick={() => setSelectedManagerId(manager.id)}
              >
                <div className="manager-avatar">
                  {manager.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="manager-info">
                  <h4>{manager.name}</h4>
                  <p className="email">{manager.email}</p>
                </div>
                {selectedManagerId === manager.id && (
                  <div className="checkmark">✓</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notes optionnelles */}
        <div className="form-section">
          <label htmlFor="notes">Notes (optionnel)</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ajoutez des notes ou commentaires pour le chef de projet..."
            className="notes-textarea"
            rows="4"
          />
        </div>

        {/* Détails du manager sélectionné */}
        {selectedManager && (
          <div className="selected-manager-details">
            <h3>Confirmation de l'attribution</h3>
            <div className="confirmation-content">
              <div className="confirmation-avatar">
                {selectedManager.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="confirmation-text">
                <p>
                  Le projet <strong>{projectData.name}</strong> sera attribué à <strong>{selectedManager.name}</strong>.
                </p>
                <p className="sub-text">
                  Montant total: <span className="amount">{projectData.totalAmount.toFixed(2)} €</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="form-actions">
          <button type="button" className="btn btn-cancel" onClick={onCancel}>
            ✗ Annuler
          </button>
          <button 
            type="submit" 
            className="btn btn-assign"
            disabled={!selectedManagerId}
          >
            ✓ Attribuer le Projet
          </button>
        </div>
      </form>
    </div>
  )
}
