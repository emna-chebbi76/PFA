import '../styles/ProjectDetails.css'

export default function ProjectDetails({ project }) {
  const statusConfig = {
    lancer: { label: 'Lancée', color: '#28a745', icon: '▶' },
    terminer: { label: 'Terminée', color: '#6c757d', icon: '✓' },
  }

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    }
    return new Date(dateString).toLocaleDateString('fr-FR', options)
  }

  const getStatusDisplay = (status) => {
    return statusConfig[status] || statusConfig.pending
  }

  const statusDisplay = getStatusDisplay(project.status)

  return (
    <div className="project-details">
      {/* Informations générales */}
      <div className="details-section">
        <h3 className="section-title">Informations Générales</h3>
        <div className="info-grid">
          <div className="info-item">
            <label>Nom du Projet</label>
            <p>{project.name}</p>
          </div>
          <div className="info-item">
            <label>État</label>
            <span 
              className="status-badge-detail"
              style={{
                backgroundColor: statusDisplay.color + '20',
                borderLeft: `4px solid ${statusDisplay.color}`,
              }}
            >
              <span className="status-icon">{statusDisplay.icon}</span>
              {statusDisplay.label}
            </span>
          </div>
          <div className="info-item">
            <label>ID du Projet</label>
            <p className="project-id-detail">#{project.id}</p>
          </div>
          <div className="info-item">
            <label>Date de Création</label>
            <p>{formatDate(project.createdAt)}</p>
          </div>
        </div>
      </div>

      {/* Chef de Projet et Commentaires */}
      <div className="details-section">
        <h3 className="section-title">Attribution & Commentaires</h3>
        <div className="info-grid">
          <div className="info-item">
            <label>Chef de Projet</label>
            {project.projectManagerName ? (
              <div className="manager-badge-detail">
                <div className="manager-avatar-detail">
                  {project.projectManagerName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <span>{project.projectManagerName}</span>
              </div>
            ) : (
              <p className="unassigned-detail">Non attribué</p>
            )}
          </div>
          {project.assignedDate && (
            <div className="info-item">
              <label>Date d'Attribution</label>
              <p>{formatDate(project.assignedDate)}</p>
            </div>
          )}
        </div>
        {project.notes && (
          <div className="comments-section">
            <label>Commentaires</label>
            <div className="comments-box">
              <p>{project.notes}</p>
            </div>
          </div>
        )}
      </div>

      {/* Montant et Articles */}
      <div className="details-section">
        <h3 className="section-title">Résumé Financier</h3>
        <div className="summary-detail">
          <div className="summary-item">
            <span className="summary-label">Montant Total</span>
            <span className="summary-value">{project.totalAmount.toFixed(2)} €</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Nombre d'Articles</span>
            <span className="summary-value">{project.articles?.length || 0}</span>
          </div>
        </div>
      </div>

      {/* Articles */}
      {project.articles && project.articles.length > 0 && (
        <div className="details-section">
          <h3 className="section-title">Articles du Projet</h3>
          <div className="articles-table-wrapper">
            <table className="details-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Quantité</th>
                  <th>Prix Unitaire</th>
                  <th>Sous-total</th>
                </tr>
              </thead>
              <tbody>
                {project.articles.map((article) => (
                  <tr key={article.id}>
                    <td className="col-id">{article.id}</td>
                    <td className="col-name">{article.name}</td>
                    <td className="col-qty">{article.quantity}</td>
                    <td className="col-price">{article.price?.toFixed(2) || '0.00'} €</td>
                    <td className="col-subtotal">{(article.subtotal || 0).toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Message si pas d'articles */}
      {(!project.articles || project.articles.length === 0) && (
        <div className="details-section">
          <div className="empty-articles">
            <p>Aucun article pour ce projet</p>
          </div>
        </div>
      )}
    </div>
  )
}
