function Dashboard() {

  return (

    <div className="dashboard">

      <h1 className="dashboard-title">
        Dashboard
      </h1>

      <div className="stats-grid">

        <div className="stat-card">

          <h3>Total Users</h3>

          <h1>1,250</h1>

        </div>

        <div className="stat-card">

          <h3>Orders</h3>

          <h1>850</h1>

        </div>

        <div className="stat-card">

          <h3>Revenue</h3>

          <h1>$25K</h1>

        </div>

        <div className="stat-card">

          <h3>AI Agents</h3>

          <h1>12</h1>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;