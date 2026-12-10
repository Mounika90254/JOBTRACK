
import { useState } from 'react'
import './App.css'

function App() {
  const [applications, setApplications] = useState([
    {
      id: 1,
      company: 'TCS',
      role: 'Software Developer',
      date: '2026-12-08',
      status: 'Applied',
    },
    {
      id: 2,
      company: 'Infosys',
      role: 'System Engineer',
      date: '2026-12-07',
      status: 'Interview',
    },
    {
      id: 3,
      company: 'EPAM',
      role: 'Software Engineer',
      date: '2026-12-05',
      status: 'Selected',
    },
  ])

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied',
  })

  const total = applications.length
  const interviews = applications.filter(a => a.status === 'Interview').length
  const selected = applications.filter(a => a.status === 'Selected').length
  const rejected = applications.filter(a => a.status === 'Rejected').length

  const filteredApplications = applications.filter(a =>
    a.company.toLowerCase().includes(search.toLowerCase()) ||
    a.role.toLowerCase().includes(search.toLowerCase())
  )

  function openAddForm() {
    setEditingId(null)
    setForm({ company: '', role: '', date: '', status: 'Applied' })
    setShowForm(true)
  }

  function editApplication(application) {
    setEditingId(application.id)
    setForm({
      company: application.company,
      role: application.role,
      date: application.date,
      status: application.status,
    })
    setShowForm(true)
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.company.trim() || !form.role.trim() || !form.date) {
      alert('Please fill in all required fields.')
      return
    }

    if (editingId !== null) {
      setApplications(applications.map(a =>
        a.id === editingId ? { ...form, id: editingId } : a
      ))
    } else {
      setApplications([
        ...applications,
        { ...form, id: Date.now() },
      ])
    }

    setShowForm(false)
    setEditingId(null)
    setForm({ company: '', role: '', date: '', status: 'Applied' })
  }

  function deleteApplication(id) {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setApplications(applications.filter(a => a.id !== id))
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">Job<span>Track.</span></h2>

        <p className="menu-label">WORKSPACE</p>
        <div className="menu-item active">▦ &nbsp; Dashboard</div>
        <div className="menu-item">▤ &nbsp; Applications</div>
        <div className="menu-item">⚙ &nbsp; Settings</div>

        <div className="sidebar-bottom">
          <div className="avatar">M</div>
          <div>
            <strong>My Workspace</strong>
            <small>Job Seeker</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>
          <button className="add-btn" onClick={openAddForm}>
            + Add Application
          </button>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{total}</h2>
            <small>All your applications</small>
          </div>
          <div className="stat-card">
            <span>Interviews</span>
            <h2>{interviews}</h2>
            <small>Interview opportunities</small>
          </div>
          <div className="stat-card">
            <span>Selected</span>
            <h2>{selected}</h2>
            <small>Successful applications</small>
          </div>
          <div className="stat-card">
            <span>Rejected</span>
            <h2>{rejected}</h2>
            <small>Unsuccessful applications</small>
          </div>
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Manage and track your job applications.</p>
            </div>

            <input
              className="search"
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {showForm && (
            <form className="application-form" onSubmit={handleSubmit}>
              <h3>{editingId !== null ? 'Edit Application' : 'Add New Application'}</h3>

              <input
                placeholder="Company name"
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
                required
              />

              <input
                placeholder="Job role"
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                required
              />

              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />

              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

              <button type="submit" className="add-btn">
                Save Application
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map(application => (
                  <tr key={application.id}>
                    <td><strong>{application.company}</strong></td>
                    <td>{application.role}</td>
                    <td>{application.date}</td>
                    <td>
                      <span className={`status ${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                    </td>
                    <td>
                      <button className="edit-btn" onClick={() => editApplication(application)}>
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => deleteApplication(application.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredApplications.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty">
                      No applications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
