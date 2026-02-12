import React, { useState } from 'react'

const BillCalculator = () => {
  const [units, setUnits] = useState('')
  const [rate, setRate] = useState('20')
  const [fixed, setFixed] = useState('150')
  const [result, setResult] = useState(null)

  const calculate = (e) => {
    e.preventDefault()
    const u = parseFloat(units) || 0
    const r = parseFloat(rate) || 0
    const f = parseFloat(fixed) || 0
    const variable = u * r
    const total = variable + f
    setResult({ units: u, rate: r, fixed: f, variable, total })
  }

  const saveBill = () => {
    if (!result) return
    try {
      const bills = JSON.parse(localStorage.getItem('bills') || '[]')
      const newBill = {
        id: Date.now(),
        units: result.units,
        rate: result.rate,
        fixed: result.fixed,
        variable: result.variable,
        total: result.total,
        createdAt: new Date().toISOString(),
      }
      bills.unshift(newBill)
      localStorage.setItem('bills', JSON.stringify(bills))
      // optional: navigate to dashboard after save
      // navigate('/dashboard')
      alert('Bill saved')
    } catch (err) {
      console.error(err)
      alert('Could not save bill')
    }
  }

  return (
    <main style={{ padding: 24, maxWidth: 760, margin: '0 auto' }}>
      <h1>Bill Calculator</h1>
      <form onSubmit={calculate} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
        <label>
          Units consumed
          <input value={units} onChange={(e) => setUnits(e.target.value)} placeholder="e.g. 350" style={{ width: '100%', padding: 10, marginTop: 6 }} />
        </label>

        <label>
          Rate per unit (PKR)
          <input value={rate} onChange={(e) => setRate(e.target.value)} style={{ width: '100%', padding: 10, marginTop: 6 }} />
        </label>

        <label>
          Fixed charges (PKR)
          <input value={fixed} onChange={(e) => setFixed(e.target.value)} style={{ width: '100%', padding: 10, marginTop: 6 }} />
        </label>

        <div>
          <button type="submit" style={{ padding: '10px 14px', background: '#10b981', color: '#fff', borderRadius: 6, border: 'none' }}>Calculate</button>
        </div>
      </form>

      {result && (
        <section style={{ marginTop: 18, background: '#f8fafc', padding: 14, borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Estimate</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Units</span>
            <strong>{result.units}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Rate</span>
            <strong>{result.rate} PKR</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Variable</span>
            <strong>{result.variable.toFixed(2)} PKR</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Fixed</span>
            <strong>{result.fixed.toFixed(2)} PKR</strong>
          </div>
          <hr />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
            <strong>Total</strong>
            <strong>{result.total.toFixed(2)} PKR</strong>
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={saveBill} style={{ padding: '8px 12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8 }}>Save bill</button>
          </div>
        </section>
      )}
    </main>
  )
}

export default BillCalculator
