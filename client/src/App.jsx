
import { useState, useEffect } from 'react'
import Analytics from './Analytics'
import Login from './Login'
import API from './api/axios'
import './App.css'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [applications, setApplications] = useState([])

  // Page navigation
  const [activePage, setActivePage] = useState('Dashboard')

  // Search and filter
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  // Form states
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  // Loading and error states
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Settings page states
  const [profileName, setProfileName] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [settingsMessage, setSettingsMessage] = useState('')
  const [settingsError, setSettingsError] = useState('')

  useEffect(() => {
    setProfileName(currentUser?.name || '')
  }, [currentUser])

  // Application form data
  const [form, setForm] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied',
  })

  // Convert MongoDB job data into frontend format
  const formatJob = (job) => ({
    id: job._id,
    company: job.company,
    role: job.position,
    date: job.appliedDate
      ? String(job.appliedDate).substring(0, 10)
      : '',
    status: job.status,
  })

  // Fetch applications from MongoDB
  useEffect(() => {
    if (!currentUser) return

    const fetchApplications = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await API.get('/jobs')
        const formattedJobs = response.data.map(formatJob)
        setApplications(formattedJobs)
      } catch (err) {
        console.error('Error fetching applications:', err)
        setError(
          err.response?.data?.message ||
          'Unable to load applications. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [currentUser])

  // Dashboard statistics
  const total = applications.length

  const interviews = applications.filter(
    a => a.status === 'Interview'
  ).length

  const selected = applications.filter(
    a => a.status === 'Selected'
  ).length

  const rejected = applications.filter(
    a => a.status === 'Rejected'
  ).length

  // Search and status filtering
  const filteredApplications = applications.filter(a => {
    const matchesSearch =
      a.company.toLowerCase().includes(search.toLowerCase()) ||
      a.role.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || a.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Open Add Application form
  function openAddForm() {
    setEditingId(null)

    setForm({
      company: '',
      role: '',
      date: new Date().toISOString().slice(0, 10),
      status: 'Applied',
    })

    setError('')
    setShowForm(true)
  }

  // Open Edit Application form
  function editApplication(application) {
    setEditingId(application.id)

    setForm({
      company: application.company,
      role: application.role,
      date: application.date,
      status: application.status,
    })

    setError('')
    setShowForm(true)
  }

  // Add or update application
  async function handleSubmit(e) {
    e.preventDefault()

    if (
      !form.company.trim() ||
      !form.role.trim() ||
      !form.date
    ) {
      alert('Please fill in all required fields.')
      return
    }

    setError('')

    const jobData = {
      company: form.company.trim(),
      position: form.role.trim(),
      appliedDate: form.date,
      status: form.status,
      location: '',
      jobType: 'Full-time',
    }

    try {
      if (editingId !== null) {
        const response = await API.put(
          `/jobs/${editingId}`,
          jobData
        )

        const updatedJob = formatJob(response.data.job)

        setApplications(prev =>
          prev.map(a =>
            a.id === editingId ? updatedJob : a
          )
        )

        alert('Application updated successfully!')
      } else {
        const response = await API.post('/jobs', jobData)

        const newJob = formatJob(response.data.job)

        setApplications(prev => [...prev, newJob])

        alert('Application added successfully!')
      }

      setShowForm(false)
      setEditingId(null)

      setForm({
        company: '',
        role: '',
        date: '',
        status: 'Applied',
      })
    } catch (err) {
      console.error('Error saving application:', err)

      setError(
        err.response?.data?.message ||
        'Unable to save application. Please try again.'
      )
    }
  }

  // Delete application
  async function deleteApplication(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmed) return

    try {
      await API.delete(`/jobs/${id}`)

      setApplications(prev =>
        prev.filter(a => a.id !== id)
      )

      alert('Application deleted successfully!')
    } catch (err) {
      console.error('Error deleting application:', err)

      setError(
        err.response?.data?.message ||
        'Unable to delete application.'
      )
    }
  }

  // Update the user's profile name
  async function handleProfileUpdate(e) {
    e.preventDefault()
    setSettingsMessage('')
    setSettingsError('')

    if (!profileName.trim()) {
      setSettingsError('Please enter your name.')
      return
    }

    try {
      const response = await API.put('/auth/profile', {
        name: profileName.trim()
      })
      setCurrentUser(response.data.user || response.data)
      setSettingsMessage('Profile updated successfully!')
    } catch (err) {
      setSettingsError(
        err.response?.data?.message ||
        'Unable to update profile. Please try again.'
      )
    }
  }

  // Change the user's password
  async function handlePasswordChange(e) {
    e.preventDefault()
    setSettingsMessage('')
    setSettingsError('')

    if (newPassword.length < 8) {
      setSettingsError('New password must contain at least 8 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setSettingsError('New password and confirmation do not match.')
      return
    }

    try {
      await API.put('/auth/change-password', {
        currentPassword,
        newPassword
      })
      alert('Password changed successfully. Please log in again with your new password.')
      localStorage.removeItem('token')
      setCurrentUser(null)
      setApplications([])
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setSettingsError(
        err.response?.data?.message ||
        'Unable to change password. Please check your current password.'
      )
    }
  }

  // Log out of JobTrack
  function handleLogout() {
    localStorage.removeItem('token')
    setCurrentUser(null)
    setApplications([])
    setActivePage('Dashboard')
    setShowForm(false)
    setEditingId(null)
  }

  // Change page
  function navigateTo(page) {
    setActivePage(page)
    setShowForm(false)
    setEditingId(null)
    setSearch('')
    setStatusFilter('All')
    setError('')
  }

  // Login page
  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="brand">
          Job<span>Track.</span>
        </h2>

        <p className="menu-label">WORKSPACE</p>

        <div
          className={`menu-item ${
            activePage === 'Dashboard' ? 'active' : ''
          }`}
          onClick={() => navigateTo('Dashboard')}
        >
          ▦ &nbsp; Dashboard
        </div>

        <div
          className={`menu-item ${
            activePage === 'Applications' ? 'active' : ''
          }`}
          onClick={() => navigateTo('Applications')}
        >
          ▤ &nbsp; Applications
        </div>

        <div
          className={`menu-item ${
            activePage === 'Settings' ? 'active' : ''
          }`}
          onClick={() => navigateTo('Settings')}
        >
          ⚙ &nbsp; Settings
        </div>

        {/* User Profile */}
        <div className="sidebar-bottom">

          <div className="avatar">
            {currentUser.name?.charAt(0).toUpperCase() || 'M'}
          </div>

          <div>
            <strong>
              {currentUser.name || 'My Workspace'}
            </strong>
            <small>Job Seeker</small>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        {/* Page Header */}
        <header className="topbar">

          <div>
            <h1>{activePage}</h1>

            <p>
              {activePage === 'Dashboard'
                ? "Welcome back! Here's your job search overview."
                : activePage === 'Applications'
                ? 'Manage and track all your job applications.'
                : 'Manage your account information.'}
            </p>
          </div>

          {activePage !== 'Settings' && (
            <button
              className="add-btn"
              onClick={openAddForm}
            >
              + Add Application
            </button>
          )}

        </header>

        {/* Error Message */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {/* Dashboard Page */}
        {activePage === 'Dashboard' && (
          <>

            {/* Statistics */}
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

            {/* Analytics */}
            <Analytics applications={applications} />

          </>
        )}

        {/* Settings Page */}
        {activePage === 'Settings' && (
          <section className="applications-section">
            <div className="section-heading">
              <div>
                <h2>My Profile</h2>
                <p>Update your account information and password.</p>
              </div>
            </div>

            {settingsMessage && <p className="success-message">{settingsMessage}</p>}
            {settingsError && <p className="error-message">{settingsError}</p>}

            <form className="application-form" onSubmit={handleProfileUpdate}>
              <h3>Profile Information</h3>
              <label>Full Name</label>
              <input
                type="text"
                value={profileName}
                onChange={e => setProfileName(e.target.value)}
                placeholder="Enter your full name"
                required
              />

              <label>Email Address</label>
              <input type="email" value={currentUser.email || ''} readOnly />

              <button type="submit" className="add-btn">Save Profile</button>
            </form>

            <form
              className="application-form"
              onSubmit={handlePasswordChange}
              style={{ marginTop: '24px' }}
            >
              <h3>Change Password</h3>
              <label>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                required
              />

              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                minLength="8"
                required
              />

              <label>Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                minLength="8"
                required
              />

              <button type="submit" className="add-btn">Change Password</button>
            </form>

            <div className="application-form" style={{ marginTop: '24px' }}>
              <h3>Sign Out</h3>
              <p>Log out of your JobTrack account on this browser.</p>
              <button type="button" className="delete-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </section>
        )}

        {/* Applications Section */}
        {(activePage === 'Dashboard' ||
          activePage === 'Applications') && (

          <section className="applications-section">

            {/* Section Heading */}
            <div className="section-heading">

              <div>
                <h2>
                  {activePage === 'Dashboard'
                    ? 'My Applications'
                    : 'All Applications'}
                </h2>

                <p>
                  {activePage === 'Dashboard'
                    ? 'Manage and track your job applications.'
                    : 'Search, filter and manage your applications.'}
                </p>
              </div>

              <input
                className="search"
                type="text"
                placeholder="Search company or role..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              {/* Status Filter */}
              {activePage === 'Applications' && (

                <select
                  className="search"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

              )}

            </div>

            {/* Add / Edit Form */}
            {showForm && (

              <form
                className="application-form"
                onSubmit={handleSubmit}
              >

                <h3>
                  {editingId !== null
                    ? 'Edit Application'
                    : 'Add New Application'}
                </h3>

                <input
                  placeholder="Company name"
                  value={form.company}
                  onChange={e =>
                    setForm({
                      ...form,
                      company: e.target.value
                    })
                  }
                  required
                />

                <input
                  placeholder="Job role"
                  value={form.role}
                  onChange={e =>
                    setForm({
                      ...form,
                      role: e.target.value
                    })
                  }
                  required
                />

                <input
                  type="date"
                  value={form.date}
                  onChange={e =>
                    setForm({
                      ...form,
                      date: e.target.value
                    })
                  }
                  required
                />

                <select
                  value={form.status}
                  onChange={e =>
                    setForm({
                      ...form,
                      status: e.target.value
                    })
                  }
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>

                <button
                  type="submit"
                  className="add-btn"
                >
                  Save Application
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                  }}
                >
                  Cancel
                </button>

              </form>

            )}

            {/* Applications Table */}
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

                  {loading ? (

                    <tr>
                      <td colSpan="5" className="empty">
                        Loading applications...
                      </td>
                    </tr>

                  ) : filteredApplications.length > 0 ? (

                    filteredApplications.map(application => (

                      <tr key={application.id}>

                        <td>
                          <strong>{application.company}</strong>
                        </td>

                        <td>{application.role}</td>

                        <td>{application.date}</td>

                        <td>
                          <span
                            className={`status ${application.status.toLowerCase()}`}
                          >
                            {application.status}
                          </span>
                        </td>

                        <td>

                          <button
                            className="edit-btn"
                            onClick={() =>
                              editApplication(application)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() =>
                              deleteApplication(application.id)
                            }
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    ))

                  ) : (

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

        )}

      </main>

    </div>
  )
}

export default App
