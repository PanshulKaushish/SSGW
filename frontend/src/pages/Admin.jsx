import React, { useEffect, useState } from 'react'
import '../style/Admin.css'

// Change this if your backend runs on a different port
const API_BASE = 'http://localhost:5000/api'

function Admin() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || null)
  const [checkingToken, setCheckingToken] = useState(true)
  const [activeTab, setActiveTab] = useState('products')

  // On load, verify any saved token is still valid (e.g. after a page refresh)
  useEffect(() => {
    if (!token) {
      setCheckingToken(false)
      return
    }
    fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Invalid session')
        setCheckingToken(false)
      })
      .catch(() => {
        localStorage.removeItem('adminToken')
        setToken(null)
        setCheckingToken(false)
      })
  }, [token])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setToken(null)
  }

  if (checkingToken) {
    return <div className="admin-loading">Checking session...</div>
  }

  if (!token) {
    return <LoginScreen onLogin={(t) => { localStorage.setItem('adminToken', t); setToken(t) }} />
  }

  return (
    <div className="admin-dashboard">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="admin-title">Admin Dashboard</h2>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="admin-tabs">
          {['products', 'categories', 'media'].map((tab) => (
            <button
              key={tab}
              className={`admin-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="admin-panel">
          {activeTab === 'products' && <ProductsTab token={token} onAuthError={handleLogout} />}
          {activeTab === 'categories' && <CategoriesTab token={token} onAuthError={handleLogout} />}
          {activeTab === 'media' && <MediaTab token={token} onAuthError={handleLogout} />}
        </div>
      </div>
    </div>
  )
}

function LoginScreen({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Login failed')
      onLogin(data.token)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        <p className="para">Sign in to manage products, categories and media.</p>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        {error && <p className="admin-login-error">{error}</p>}

        <button type="submit" className="botn w-100" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="admin-login-note">
          No account yet? Run <code>node scripts/createAdmin.js email password</code> in your backend folder.
        </p>
      </form>
    </div>
  )
}

// Shared helper: fetch with the Authorization header attached, and handle expired sessions
async function authFetch(url, token, onAuthError, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { ...(options.headers || {}), Authorization: `Bearer ${token}` },
  })
  if (res.status === 401) {
    onAuthError()
    throw new Error('Session expired. Please log in again.')
  }
  return res
}

function ProductsTab({ token, onAuthError }) {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    name: '', categorySlug: '', description: '', unit: '', minOrderQty: 1,
  })
  const [imageFiles, setImageFiles] = useState(null)
  const [status, setStatus] = useState('')

  const loadProducts = () => {
    fetch(`${API_BASE}/products`).then((r) => r.json()).then(setProducts).catch(() => setStatus('Could not reach backend - is it running?'))
  }
  const loadCategories = () => {
    fetch(`${API_BASE}/categories`).then((r) => r.json()).then(setCategories).catch(() => {})
  }

  useEffect(() => {
    loadProducts()
    loadCategories()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Saving...')
    const data = new FormData()
    Object.entries(form).forEach(([key, val]) => data.append(key, val))
    if (imageFiles) {
      Array.from(imageFiles).forEach((file) => data.append('images', file))
    }

    try {
      const res = await authFetch(`${API_BASE}/products`, token, onAuthError, { method: 'POST', body: data })
      if (!res.ok) throw new Error('Failed to save product')
      setStatus('Product added.')
      setForm({ name: '', categorySlug: '', description: '', unit: '', minOrderQty: 1 })
      setImageFiles(null)
      loadProducts()
    } catch (err) {
      setStatus(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await authFetch(`${API_BASE}/products/${id}`, token, onAuthError, { method: 'DELETE' })
      loadProducts()
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-xxl-4">
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h5>Add Product</h5>
          <input
            className="form-control mb-2" placeholder="Product name" required
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <select
            className="form-select mb-2" required
            value={form.categorySlug} onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
          >
            <option value="">Select category</option>
            {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
          <textarea
            className="form-control mb-2" placeholder="Description" rows="3"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            className="form-control mb-2" placeholder="Unit (e.g. per piece)"
            value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
          />
          <input
            type="file" className="form-control mb-3" multiple accept="image/*"
            onChange={(e) => setImageFiles(e.target.files)}
          />
          <button type="submit" className="botn w-100">Add Product</button>
          {status && <p className="admin-status">{status}</p>}
        </form>
      </div>

      <div className="col-xxl-8">
        <div className="admin-list-card">
          <h5>Existing Products ({products.length})</h5>
          {products.length === 0 && <p className="para">No products yet.</p>}
          {products.map((p) => (
            <div className="admin-list-row" key={p.id}>
              <div>
                <strong>{p.name}</strong>
                <p className="para mb-0">{p.categorySlug} · {p.unit}</p>
              </div>
              <button className="admin-delete-btn" onClick={() => handleDelete(p.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CategoriesTab({ token, onAuthError }) {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name: '', description: '' })
  const [imageFile, setImageFile] = useState(null)
  const [status, setStatus] = useState('')

  const loadCategories = () => {
    fetch(`${API_BASE}/categories`).then((r) => r.json()).then(setCategories).catch(() => setStatus('Could not reach backend - is it running?'))
  }

  useEffect(() => { loadCategories() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('Saving...')
    const data = new FormData()
    Object.entries(form).forEach(([key, val]) => data.append(key, val))
    if (imageFile) data.append('image', imageFile)

    try {
      const res = await authFetch(`${API_BASE}/categories`, token, onAuthError, { method: 'POST', body: data })
      if (!res.ok) throw new Error('Failed to save category')
      setStatus('Category added.')
      setForm({ name: '', description: '' })
      setImageFile(null)
      loadCategories()
    } catch (err) {
      setStatus(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return
    try {
      await authFetch(`${API_BASE}/categories/${id}`, token, onAuthError, { method: 'DELETE' })
      loadCategories()
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-xxl-4">
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h5>Add Category</h5>
          <input
            className="form-control mb-2" placeholder="Category name" required
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            className="form-control mb-2" placeholder="Description" rows="3"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="file" className="form-control mb-3" accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
          />
          <button type="submit" className="botn w-100">Add Category</button>
          {status && <p className="admin-status">{status}</p>}
        </form>
      </div>

      <div className="col-xxl-8">
        <div className="admin-list-card">
          <h5>Existing Categories ({categories.length})</h5>
          {categories.length === 0 && <p className="para">No categories yet.</p>}
          {categories.map((c) => (
            <div className="admin-list-row" key={c.id}>
              <div>
                <strong>{c.name}</strong>
                <p className="para mb-0">/{c.slug}</p>
              </div>
              <button className="admin-delete-btn" onClick={() => handleDelete(c.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MediaTab({ token, onAuthError }) {
  const [media, setMedia] = useState([])
  const [files, setFiles] = useState(null)
  const [status, setStatus] = useState('')

  const loadMedia = () => {
    fetch(`${API_BASE}/media`).then((r) => r.json()).then(setMedia).catch(() => setStatus('Could not reach backend - is it running?'))
  }

  useEffect(() => { loadMedia() }, [])

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!files || files.length === 0) {
      setStatus('Choose at least one image first.')
      return
    }
    setStatus('Uploading...')
    const data = new FormData()
    Array.from(files).forEach((file) => data.append('files', file))

    try {
      const res = await authFetch(`${API_BASE}/media`, token, onAuthError, { method: 'POST', body: data })
      if (!res.ok) throw new Error('Failed to upload media')
      setStatus('Uploaded.')
      setFiles(null)
      loadMedia()
    } catch (err) {
      setStatus(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image? Any page referencing this ID will show a blank placeholder.')) return
    try {
      await authFetch(`${API_BASE}/media/${id}`, token, onAuthError, { method: 'DELETE' })
      loadMedia()
    } catch (err) {
      setStatus(err.message)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-xxl-4">
        <form className="admin-form-card" onSubmit={handleUpload}>
          <h5>Upload Media</h5>
          <p className="para" style={{ fontSize: '13px' }}>
            Each image gets a numeric ID. Use that ID with the <code>&lt;Media id=&#123;X&#125; /&gt;</code> component anywhere in the site to display it.
          </p>
          <input
            type="file" className="form-control mb-3" multiple accept="image/*"
            onChange={(e) => setFiles(e.target.files)}
          />
          <button type="submit" className="botn w-100">Upload</button>
          {status && <p className="admin-status">{status}</p>}
        </form>
      </div>

      <div className="col-xxl-8">
        <div className="admin-list-card">
          <h5>Media Library ({media.length})</h5>
          {media.length === 0 && <p className="para">No media uploaded yet.</p>}
          <div className="admin-media-grid">
            {media.map((m) => (
              <div className="admin-media-item" key={m.id}>
                <img src={`http://localhost:5000${m.url}`} alt={m.label} />
                <div className="admin-media-info">
                  <span className="admin-media-id">ID: {m.id}</span>
                  <p className="para mb-1">{m.label}</p>
                  <button className="admin-delete-btn" onClick={() => handleDelete(m.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admin
