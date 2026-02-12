import React, { useMemo } from 'react'

const Dashboard = () => {
  const bills = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('bills') || '[]')
    } catch (err) {
      console.error('Error loading bills:', err)
      return []
    }
  }, [])

  return (
    <main style={{ padding: 24, maxWidth: 980, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>Dashboard</h1>
      <p>Your saved bills:</p>
      <section style={{ marginTop: 16, display: 'grid', gap: 12 }}>
        {bills.length === 0 ? (
          <p style={{ color: '#888' }}>No bills saved yet. Go to the <strong>Calculator</strong> and save your first bill.</p>
        ) : (
          bills.map((bill) => (
            <div key={bill.id} style={{ background: '#fff', padding: 12, borderRadius: 8, boxShadow: '0 6px 18px rgba(20,23,28,0.05)' }}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {bill.image && (
                  <div style={{ flex: '0 0 auto', maxWidth: 120 }}>
                    <img src={bill.image} alt="Bill" style={{ width: 120, height: 120, borderRadius: 6, objectFit: 'cover', border: '1px solid #e5e7eb' }} />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <strong>{new Date(bill.createdAt).toLocaleDateString()}</strong>
                      <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                        {bill.units} units @ {bill.rate} PKR/unit
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 18, fontWeight: 'bold', color: '#2563eb' }}>{bill.total.toFixed(2)} PKR</div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: 6, marginTop: 8, fontSize: 13, color: '#666' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Variable</span>
                      <span>{bill.variable.toFixed(2)} PKR</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Fixed</span>
                      <span>{bill.fixed.toFixed(2)} PKR</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  )
}

export default Dashboard
