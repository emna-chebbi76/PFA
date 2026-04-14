import { useState, useMemo } from 'react'
import '../styles/ArticlesReview.css'

export default function ArticlesReview({ articles, onAccept, onReject }) {
  const [articlePrices, setArticlePrices] = useState(
    articles.reduce((acc, article) => {
      acc[article.id] = 0
      return acc
    }, {})
  )

  // Calcul automatique des totaux
  const calculations = useMemo(() => {
    const items = articles.map((article) => ({
      ...article,
      price: parseFloat(articlePrices[article.id]) || 0,
      subtotal: (parseFloat(articlePrices[article.id]) || 0) * (article.quantity || 0),
    }))

    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0)

    return { items, totalAmount }
  }, [articlePrices, articles])

  const handlePriceChange = (articleId, value) => {
    setArticlePrices({
      ...articlePrices,
      [articleId]: value,
    })
  }

  const handleAccept = () => {
    const data = {
      articles: calculations.items,
      totalAmount: calculations.totalAmount,
      status: 'accepted',
      timestamp: new Date().toISOString(),
    }
    onAccept(data)
  }

  const canModifyPrices = true
  const canApprove = true

  return (
    <div className="articles-review-container">
      <div className="review-header">
        <h1>Révision de l'Offre de Projet</h1>
        <p>Articles extraits du PDF</p>
      </div>

      <div className="table-wrapper">
        <table className="articles-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom de l'Article</th>
              <th>Quantité</th>
              <th>Prix Unitaire</th>
              <th>Sous-total</th>
            </tr>
          </thead>
          <tbody>
            {calculations.items.map((item) => (
              <tr key={item.id}>
                <td className="id-col">{item.id}</td>
                <td className="name-col">{item.name}</td>
                <td className="quantity-col">{item.quantity}</td>
                <td className="price-col">
                  {canModifyPrices ? (
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={articlePrices[item.id] || ''}
                      onChange={(e) => handlePriceChange(item.id, e.target.value)}
                      placeholder="0.00"
                      className="price-input"
                    />
                  ) : (
                    <span className="price-display">{item.price.toFixed(2)} €</span>
                  )}
                </td>
                <td className="subtotal-col">{item.subtotal.toFixed(2)} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary-section">
        <div className="summary-box">
          <div className="summary-row">
            <span className="summary-label">Nombre d'articles :</span>
            <span className="summary-value">{calculations.items.length}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Montant total :</span>
            <span className="summary-value total">{calculations.totalAmount.toFixed(2)} €</span>
          </div>
        </div>
      </div>

      <div className="actions">
        {canApprove && (
          <>
            <button className="btn btn-accept" onClick={handleAccept}>
              ✓ Accepter
            </button>
            <button className="btn btn-reject" onClick={onReject}>
              ✗ Refuser
            </button>
          </>
        )}

        {!canApprove && (
          <p className="info-message">Seul le Superviseur peut valider cette offre</p>
        )}
      </div>
    </div>
  )
}
