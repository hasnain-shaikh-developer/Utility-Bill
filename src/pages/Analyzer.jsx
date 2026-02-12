import React, { useMemo, useState } from 'react'

const Analyzer = () => {
  const [selectedBill, setSelectedBill] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const bills = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('bills') || '[]')
    } catch (err) {
      console.error('Error loading bills:', err)
      return []
    }
  }, [])

  const stats = useMemo(() => {
    if (bills.length === 0) return null
    try {
      const totalBill = bills.reduce((sum, b) => sum + b.total, 0)
      const avgBill = totalBill / bills.length
      const totalUnits = bills.reduce((sum, b) => sum + b.units, 0)
      const avgUnits = totalUnits / bills.length
      const maxBill = Math.max(...bills.map(b => b.total))
      const minBill = Math.min(...bills.map(b => b.total))

      return {
        totalBills: bills.length,
        totalAmount: totalBill,
        avgBill,
        totalUnits,
        avgUnits,
        maxBill,
        minBill,
      }
    } catch (err) {
      console.error('Error analyzing bills:', err)
      return null
    }
  }, [bills])

  const getBillExplanation = (bill) => {
    const percentageVariable = ((bill.variable / bill.total) * 100).toFixed(1)
    const percentageFixed = ((bill.fixed / bill.total) * 100).toFixed(1)
    return `Your bill of ${bill.total.toFixed(2)} PKR was calculated based on:
    
• Units Consumed: ${bill.units} units
• Rate per Unit: ${bill.rate} PKR
• Variable Charges: ${bill.variable.toFixed(2)} PKR (${percentageVariable}% of total)
  → This is ${bill.units} units × ${bill.rate} PKR = ${bill.variable.toFixed(2)} PKR

• Fixed Charges: ${bill.fixed.toFixed(2)} PKR (${percentageFixed}% of total)
  → These are base/monthly charges applied regardless of usage

Total = Variable (${bill.variable.toFixed(2)}) + Fixed (${bill.fixed.toFixed(2)}) = ${bill.total.toFixed(2)} PKR`
  }

  const handleAnalyzeClick = (bill) => {
    setSelectedBill(bill)
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 2500)
  }

  return (
    <main style={{ padding: 24, maxWidth: 980, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>Bill Analyzer</h1>
      
      {bills.length === 0 ? (
        <p style={{ color: '#888' }}>No bills to analyze yet. Save bills from the Calculator first.</p>
      ) : (
        <>
          <section style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <div style={{ background: '#f0f9ff', padding: 14, borderRadius: 8 }}>
              <p style={{ margin: 0, color: '#666', fontSize: 12 }}>Total Bills</p>
              <strong style={{ fontSize: 24 }}>{stats.totalBills}</strong>
            </div>

            <div style={{ background: '#f0fdf4', padding: 14, borderRadius: 8 }}>
              <p style={{ margin: 0, color: '#666', fontSize: 12 }}>Total Amount</p>
              <strong style={{ fontSize: 24 }}>{stats.totalAmount.toFixed(0)} PKR</strong>
            </div>

            <div style={{ background: '#fef3c7', padding: 14, borderRadius: 8 }}>
              <p style={{ margin: 0, color: '#666', fontSize: 12 }}>Average Bill</p>
              <strong style={{ fontSize: 24 }}>{stats.avgBill.toFixed(0)} PKR</strong>
            </div>

            <div style={{ background: '#fce7f3', padding: 14, borderRadius: 8 }}>
              <p style={{ margin: 0, color: '#666', fontSize: 12 }}>Total Units</p>
              <strong style={{ fontSize: 24 }}>{stats.totalUnits.toFixed(0)}</strong>
            </div>
          </section>

          <section style={{ marginTop: 18, background: '#f8fafc', padding: 14, borderRadius: 8 }}>
            <h3>Usage Trends</h3>
            <div style={{ display: 'grid', gap: 8, fontSize: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Avg units per bill</span>
                <strong>{stats.avgUnits.toFixed(0)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Highest bill</span>
                <strong>{stats.maxBill.toFixed(2)} PKR</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Lowest bill</span>
                <strong>{stats.minBill.toFixed(2)} PKR</strong>
              </div>
            </div>
          </section>

          <section style={{ marginTop: 18 }}>
            <h3>All Bills</h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {bills.map((bill) => (
                <div key={bill.id} style={{ background: '#fff', padding: 12, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', cursor: 'pointer' }} onClick={() => setSelectedBill(bill)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{new Date(bill.createdAt).toLocaleDateString()}</strong>
                      <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                        {bill.units} units @ {bill.rate} PKR/unit
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 18, fontWeight: 'bold' }}>{bill.total.toFixed(2)} PKR</div>
                      <button onClick={() => handleAnalyzeClick(bill)} style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: 6, fontSize: 12, marginTop: 4, cursor: 'pointer' }}>
                        Analyzer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {selectedBill && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => !isLoading && setSelectedBill(null)}>
              <div style={{ background: '#fff', padding: 24, borderRadius: 10, maxWidth: 500, maxHeight: '80vh', overflow: 'auto', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h2 style={{ margin: 0 }}>Bill Analyzer</h2>
                  {!isLoading && (
                    <button onClick={() => setSelectedBill(null)} style={{ background: 'transparent', border: 'none', fontSize: 24, cursor: 'pointer' }}>✕</button>
                  )}
                </div>

                {isLoading ? (
                  <div style={{ textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 14, color: '#666', marginBottom: 16 }}>Analyzing your bill...</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2563eb', animation: 'pulse 1.4s infinite' }}></div>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2563eb', animation: 'pulse 1.4s infinite', animationDelay: '0.2s' }}></div>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#2563eb', animation: 'pulse 1.4s infinite', animationDelay: '0.4s' }}></div>
                    </div>
                    <style>{`
                      @keyframes pulse {
                        0%, 100% { opacity: 0.3; transform: scale(1); }
                        50% { opacity: 1; transform: scale(1.2); }
                      }
                    `}</style>
                  </div>
                ) : (
                  <>
                    <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span>Date</span>
                        <strong>{new Date(selectedBill.createdAt).toLocaleDateString()}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span>Total Amount</span>
                        <strong style={{ fontSize: 18, color: '#2563eb' }}>{selectedBill.total.toFixed(2)} PKR</strong>
                      </div>
                    </div>
                    <div style={{ background: '#f0f9ff', padding: 12, borderRadius: 8, whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.6, color: '#333' }}>
                      {getBillExplanation(selectedBill)}
                    </div>
                    <button onClick={() => setSelectedBill(null)} style={{ width: '100%', marginTop: 16, padding: '10px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Close</button>
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default Analyzer
