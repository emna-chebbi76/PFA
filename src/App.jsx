import { useState } from 'react'
import PdfUploadZone from './components/PdfUploadZone'
import ArticlesReview from './components/ArticlesReview'
import ProjectAssignment from './components/ProjectAssignment'
import ProjectsList from './components/ProjectsList'
import Modal from './components/Modal'
import ProjectDetails from './components/ProjectDetails'
import ToastContainer, { useToast } from './components/ToastContainer'
import './App.css'

function App() {
  const { toasts, removeToast, showSuccess, showError, showWarning, showInfo } = useToast()
  const [currentStep, setCurrentStep] = useState('projects') // 'upload', 'review', 'assign', 'projects'
  const [extractedArticles, setExtractedArticles] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [pendingProjectData, setPendingProjectData] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [projectManagers] = useState([
    { id: 1, name: 'Alice Martin', email: 'alice.martin@company.com', experience: '5' },
    { id: 2, name: 'Bob Dupont', email: 'bob.dupont@company.com', experience: '8' },
    { id: 3, name: 'Claire Rousseau', email: 'claire.rousseau@company.com', experience: '6' },
    { id: 4, name: 'David Leclerc', email: 'david.leclerc@company.com', experience: '4' },
    { id: 5, name: 'Emma Fontaine', email: 'emma.fontaine@company.com', experience: '7' },
  ])
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Projet Infrastructure Serveurs',
      status: 'terminer',
      totalAmount: 12500.0,
      articles: [
        { id: 1, name: 'Serveur Dell PowerEdge R750', quantity: 2, price: 5000, subtotal: 10000 },
        { id: 2, name: 'RAM 32GB DDR4', quantity: 4, price: 625, subtotal: 2500 },
      ],
      createdAt: '2026-03-15T10:30:00',
      projectManagerName: 'Alice Martin',
      notes: 'Projet critiqué à cause des serveurs haute performance. Nécessite une attention particulière aux sauvegardes.',
    },
    {
      id: 2,
      name: 'Mise à niveau Stockage',
      status: 'lancer',
      totalAmount: 8750.5,
      articles: [
        { id: 1, name: 'Disque SSD 2TB NVMe', quantity: 10, price: 875.05, subtotal: 8750.5 },
      ],
      createdAt: '2026-03-20T14:45:00',
      projectManagerName: 'Bob Dupont',
      notes: 'Coordonner avec l\'équipe infrastructure avant deployment. Prévoir maintenance système.',
    },
    {
      id: 3,
      name: 'Câblage Réseau Datacenter',
      status: 'lancer',
      totalAmount: 3500.0,
      articles: [{ id: 1, name: 'Câble Ethernet Cat6 1m', quantity: 50, price: 70, subtotal: 3500 }],
      createdAt: '2026-04-05T09:15:00',
      projectManagerName: 'Claire Rousseau',
    },
  ])

  const handleFileSelect = async (file) => {
    setIsLoading(true)

    // Simulation : dans la réalité, vous appeleriez votre API OCR
    // const formData = new FormData()
    // formData.append('file', file)
    // const response = await fetch('/api/ocr/extract', {
    //   method: 'POST',
    //   body: formData
    // })
    // const data = await response.json()

    // Simulation des données extraites
    setTimeout(() => {
      const mockArticles = [
        { id: 1, name: 'Serveur Dell PowerEdge R750', quantity: 2 },
        { id: 2, name: 'Disque SSD 2TB NVMe', quantity: 10 },
        { id: 3, name: 'Barrette RAM 32GB DDR4', quantity: 4 },
        { id: 4, name: 'Câble Ethernet Cat6 1m', quantity: 50 },
      ]

      setExtractedArticles(mockArticles)
      setCurrentStep('review')
      setIsLoading(false)
    }, 2000)
  }

  const handleAccept = (reviewData) => {
    console.log('Offre validée, passage à l\'attribution :', reviewData)
    
    // Stocker les données pour l'attribution
    const newProject = {
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      name: `Offre ${new Date().toLocaleDateString('fr-FR')}`,
      status: 'lancer',
      totalAmount: reviewData.totalAmount,
      articles: reviewData.articles,
      createdAt: new Date().toISOString(),
    }
    
    setPendingProjectData(newProject)
    setCurrentStep('assign')
  }

  const handleAssign = (assignmentData) => {
    console.log('Projet attribué à :', assignmentData)
    
    if (!pendingProjectData) return
    
    // Ajouter le chef de projet et les notes au projet
    const finalProject = {
      ...pendingProjectData,
      projectManager: assignmentData.managerId,
      projectManagerName: assignmentData.managerName,
      assignedDate: new Date().toISOString(),
      notes: assignmentData.notes || null,
    }
    
    setProjects([finalProject, ...projects])
    showSuccess(`✓ Projet attribué à ${assignmentData.managerName}`)
    setCurrentStep('projects')
    setExtractedArticles([])
    setPendingProjectData(null)
  }

  const handleReject = () => {
    console.log('Offre refusée')
    showWarning('Offre refusée')
    setCurrentStep('projects')
    setExtractedArticles([])
    setPendingProjectData(null)
  }

  const handleViewDetails = (project) => {
    console.log('Voir les détails du projet :', project)
    setSelectedProject(project)
  }

  const handleUpdateStatus = (projectId, newStatus) => {
    const project = projects.find(p => p.id === projectId)
    const statusLabels = {
      lancer: 'Lancée',
      terminer: 'Terminée',
    }
    
    setProjects(
      projects.map((p) => (p.id === projectId ? { ...p, status: newStatus } : p))
    )
    
    if (newStatus === 'terminer') {
      showSuccess(`✓ Projet terminé avec succès`)
    }
    
    console.log(`Projet ${projectId} - Statut mis à jour: ${newStatus}`)
  }

  return (
    <div className="app">
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
      
      <Modal 
        isOpen={!!selectedProject} 
        title={selectedProject?.name || 'Détails du Projet'}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && <ProjectDetails project={selectedProject} />}
      </Modal>
      
      {/* Sidebar Navigation */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>📊 Menu</h2>
          <button 
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            title="Fermer le menu"
          >
            ✕
          </button>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`sidebar-nav-btn ${currentStep === 'projects' ? 'active' : ''}`}
            onClick={() => setCurrentStep('projects')}
          >
            <span className="nav-icon">📋</span>
            <span>Mes Projets</span>
          </button>
          <button
            className={`sidebar-nav-btn ${currentStep === 'upload' ? 'active' : ''}`}
            onClick={() => setCurrentStep('upload')}
          >
            <span className="nav-icon">📄</span>
            <span>Importer PDF</span>
          </button>
        </nav>
      </aside>

      {/* Sidebar Toggle Button */}
      {/* Moved to header below */}

      {/* Main Content */}
      <div className={`main-wrapper ${sidebarOpen ? 'expanded' : 'full'}`}>
        <header className="app-header">
          <div className="header-top">
            {!sidebarOpen && (
              <button 
                className="sidebar-toggle-btn-header"
                onClick={() => setSidebarOpen(true)}
                title="Ouvrir le menu"
              >
                ☰
              </button>
            )}
            <h1>Gestion des Offres & Projets</h1>
          </div>
        </header>

        <main className="app-main">
          {currentStep === 'projects' && (
            <ProjectsList
              projects={projects}
              onViewDetails={handleViewDetails}
              onUpdateStatus={handleUpdateStatus}
            />
          )}
          {currentStep === 'upload' && (
            <PdfUploadZone onFileSelect={handleFileSelect} isLoading={isLoading} />
          )}
          {currentStep === 'review' && (
            <ArticlesReview
              articles={extractedArticles}
              onAccept={handleAccept}
              onReject={handleReject}
            />
          )}
          {currentStep === 'assign' && pendingProjectData && (
            <ProjectAssignment
              projectData={pendingProjectData}
              projectManagers={projectManagers}
              onAssign={handleAssign}
              onCancel={() => {
                setCurrentStep('projects')
                setPendingProjectData(null)
                setExtractedArticles([])
              }}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
