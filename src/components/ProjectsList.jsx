import { useState, useMemo } from 'react'
import '../styles/ProjectsList.css'

export default function ProjectsList({ projects = [], onViewDetails, onUpdateStatus }) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const statusConfig = {
    lancer: { label: 'Lancée', color: '#28a745', icon: '▶' },
    terminer: { label: 'Terminée', color: '#6c757d', icon: '✓' },
  }

  // Filtrage et tri des projets
  const filteredProjects = useMemo(() => {
    let filtered = projects

    if (filterStatus !== 'all') {
      filtered = filtered.filter((p) => p.status === filterStatus)
    }

    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt) - new Date(a.createdAt)
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name)
      }
      return 0
    })

    return filtered
  }, [projects, filterStatus, sortBy])

  // Statistiques
  const stats = useMemo(() => {
    const total = projects.length
    const byStatus = {}

    Object.keys(statusConfig).forEach((status) => {
      byStatus[status] = projects.filter((p) => p.status === status).length
    })

    return { total, byStatus }
  }, [projects])

  const getStatusDisplay = (status) => {
    const config = statusConfig[status] || statusConfig.pending
    return config
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
    return new Date(dateString).toLocaleDateString('fr-FR', options)
  }

  return (
    <div className="projects-list-container">
      <div className="list-header">
        <h1>Gestion des Projets</h1>
        <p>Suivi complet de toutes les offres et projets</p>
      </div>

      {/* Statistiques */}
      <div className="statistics-grid">
        <div className="stat-card total">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total</div>
        </div>
        {Object.entries(statusConfig).map(([status, config]) => (
          <div key={status} className={`stat-card ${status}`}>
            <div className="stat-number">{stats.byStatus[status] || 0}</div>
            <div className="stat-label">{config.label}</div>
          </div>
        ))}
      </div>

      {/* Contrôles */}
      <div className="controls-section">
        <div className="filter-group">
          <label htmlFor="filter-status">Filtrer par état :</label>
          <select
            id="filter-status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tous les états</option>
            {Object.entries(statusConfig).map(([status, config]) => (
              <option key={status} value={status}>
                {config.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sort-group">
          <label htmlFor="sort-by">Trier par :</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
            <option value="date">Date récente</option>
            <option value="name">Nom</option>
          </select>
        </div>
      </div>

      {/* Tableau des projets */}
      <div className="table-wrapper">
        {filteredProjects.length > 0 ? (
          <table className="projects-table">
            <thead>
              <tr>
                <th>Nom du Projet</th>
                <th>Chef de Projet</th>
                <th>État</th>
                <th>Montant Total</th>
                <th>Nombre d'Articles</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => {
                const statusDisplay = getStatusDisplay(project.status)
                return (
                  <tr key={project.id} className={`status-${project.status}`}>
                    <td className="name-col">
                      <div className="project-name">{project.name}</div>
                      <div className="project-id">ID: {project.id}</div>
                    </td>
                    <td className="manager-col">
                      {project.projectManagerName ? (
                        <div className="manager-info">
                          <div className="manager-avatar">
                            {project.projectManagerName
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <span className="manager-name">{project.projectManagerName}</span>
                        </div>
                      ) : (
                        <span className="unassigned">Non attribué</span>
                      )}
                    </td>
                    <td className="status-col">
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: statusDisplay.color + '20',
                          borderLeft: `4px solid ${statusDisplay.color}`,
                        }}
                      >
                        <span className="status-icon">{statusDisplay.icon}</span>
                        {statusDisplay.label}
                      </span>
                    </td>
                    <td className="amount-col">
                      <strong>{project.totalAmount.toFixed(2)} €</strong>
                    </td>
                    <td className="articles-col">{project.articles?.length || 0} articles</td>
                    <td className="date-col">{formatDate(project.createdAt)}</td>
                    <td className="actions-col">
                      <button
                        className="btn btn-view"
                        onClick={() => onViewDetails(project)}
                        title="Voir les détails"
                      >
                        Voir
                      </button>
                      {project.status === 'lancer' && (
                        <button
                          className="btn btn-complete"
                          onClick={() => onUpdateStatus(project.id, 'terminer')}
                          title="Marquer comme terminé"
                        >
                          Terminer
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p className="empty-text">Aucun projet trouvé</p>
            <p className="empty-subtext">
              {filterStatus === 'all' ? 'Commencez par importer un fichier PDF' : 'Aucun projet avec cet état'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
