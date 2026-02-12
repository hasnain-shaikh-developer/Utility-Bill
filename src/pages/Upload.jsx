import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Upload = () => {
  const navigate = useNavigate()
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!image) {
      alert('Please upload an image')
      return
    }

    setIsUploading(true)
    setTimeout(() => {
      try {
        const newBill = {
          id: Date.now(),
          createdAt: new Date().toISOString(),
          image: imagePreview,
          units: 0,
          rate: 0,
          fixed: 0,
          variable: 0,
          total: 0,
        }

        const bills = JSON.parse(localStorage.getItem('bills') || '[]')
        bills.unshift(newBill)
        localStorage.setItem('bills', JSON.stringify(bills))

        alert('Bill image uploaded successfully!')
        setIsUploading(false)
        setImage(null)
        setImagePreview(null)
        navigate('/dashboard')
      } catch (err) {
        console.error(err)
        alert('Error saving bill')
        setIsUploading(false)
      }
    }, 2000)
  }

  return (
    <main style={{ padding: 24, maxWidth: 560, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>Upload Bill Image</h1>
      <p style={{ color: '#666' }}>Upload your utility bill image to save it.</p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16, marginTop: 18 }}>
        {/* Image Upload */}
        <div style={{ border: '2px dashed #2563eb', borderRadius: 8, padding: 40, textAlign: 'center', background: '#f0f9ff' }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: 'none' }}
            id="imageInput"
          />
          <label htmlFor="imageInput" style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: 14, color: '#2563eb' }}>
              <div style={{ marginBottom: 12, fontSize: 40 }}>📸</div>
              {imagePreview ? (
                <>
                  <strong>Image selected</strong>
                  <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 12 }}>Click to change</p>
                </>
              ) : (
                <>
                  <strong>Click to upload bill image</strong>
                  <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 12 }}>or drag and drop</p>
                </>
              )}
            </div>
          </label>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8 }}>
            <p style={{ margin: '0 0 8px 0', fontSize: 12, color: '#666' }}>Preview:</p>
            <img src={imagePreview} alt="Bill preview" style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 6 }} />
          </div>
        )}

        {/* Submit Button */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            type="submit"
            disabled={isUploading || !imagePreview}
            style={{
              flex: 1,
              padding: '12px 14px',
              background: isUploading || !imagePreview ? '#ccc' : '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              cursor: isUploading || !imagePreview ? 'not-allowed' : 'pointer',
            }}
          >
            {isUploading ? 'Uploading...' : 'Upload Bill Image'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            disabled={isUploading}
            style={{
              padding: '12px 14px',
              background: '#e5e7eb',
              color: '#333',
              border: 'none',
              borderRadius: 6,
              cursor: isUploading ? 'not-allowed' : 'pointer',
            }}
          >
            Cancel
          </button>
        </div>
      </form>

      {isUploading && (
        <div style={{ marginTop: 18, textAlign: 'center', padding: 16, background: '#f0fdf4', borderRadius: 8 }}>
          <div style={{ fontSize: 14, color: '#666' }}>Uploading your bill...</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981', animation: 'pulse 1.4s infinite' }}></div>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981', animation: 'pulse 1.4s infinite', animationDelay: '0.2s' }}></div>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981', animation: 'pulse 1.4s infinite', animationDelay: '0.4s' }}></div>
          </div>
          <style>{`
            @keyframes pulse {
              0%, 100% { opacity: 0.3; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.2); }
            }
          `}</style>
        </div>
      )}
    </main>
  )
}

export default Upload
