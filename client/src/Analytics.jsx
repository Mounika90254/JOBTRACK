
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'

function Analytics({ applications = [] }) {
  const statuses = ['Applied', 'Interview', 'Selected', 'Rejected']

  const total = applications.length

  const interviews = applications.filter(
    app => app.status === 'Interview'
  ).length

  const selected = applications.filter(
    app => app.status === 'Selected'
  ).length

  const interviewRate = total
    ? Math.round((interviews / total) * 100)
    : 0

  const selectionRate = total
    ? Math.round((selected / total) * 100)
    : 0

  const data = statuses.map(status => ({
    name: status,
    value: applications.filter(
      app => app.status === status
    ).length
  }))

  const colors = ['#6366f1', '#f59e0b', '#10b981', '#ef4444']

  return (
    <section className="analytics-section">
      <h2>Application Analytics</h2>
      <p>Understand your job search progress.</p>

      <div className="analytics-metrics">
        <div className="metric-card">
          <h3>Interview Rate</h3>
          <h2>{interviewRate}%</h2>
          <p>Applications reaching interviews</p>
        </div>

        <div className="metric-card">
          <h3>Selection Rate</h3>
          <h2>{selectionRate}%</h2>
          <p>Successfully selected applications</p>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Application Status</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card">
          <h3>Applications Overview</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}

export default Analytics
