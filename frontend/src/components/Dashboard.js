import React from 'react';

const Dashboard = ({ items }) => {
  const stats = {
    total: items.length,
    lost: items.filter(i => i.status === 'lost').length,
    found: items.filter(i => i.status === 'found').length,
    claimed: items.filter(i => i.status === 'claimed').length,
  };

  const recentItems = [...items].sort((a, b) => new Date(b.date_reported) - new Date(a.date_reported)).slice(0, 5);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(dateStr));
  };

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Total Reports</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card lost">
          <div className="stat-icon">❓</div>
          <div className="stat-content">
            <h3>Lost Items</h3>
            <p className="stat-number">{stats.lost}</p>
          </div>
        </div>
        <div className="stat-card found">
          <div className="stat-icon">🔍</div>
          <div className="stat-content">
            <h3>Found Items</h3>
            <p className="stat-number">{stats.found}</p>
          </div>
        </div>
        <div className="stat-card claimed">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Claimed Items</h3>
            <p className="stat-number">{stats.claimed}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-details">
        <div className="recent-activity card">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {recentItems.length > 0 ? (
              recentItems.map(item => (
                <div key={item.item_id} className="activity-item">
                  <div className={`status-dot status-${item.status}`}></div>
                  <div className="activity-info">
                    <strong>{item.item_name}</strong>
                    <p>{item.location} • {formatDate(item.date_reported)}</p>
                  </div>
                  <span className={`status-text color-${item.status}`}>{item.status}</span>
                </div>
              ))
            ) : (
              <p className="empty-msg">No recent activity found.</p>
            )}
          </div>
        </div>

        <div className="summary-card card">
          <h3>System Summary</h3>
          <div className="summary-content">
            <div className="summary-row">
              <span>Recovery Rate</span>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar" 
                  style={{ width: `${stats.total > 0 ? (stats.claimed / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
              <span>{stats.total > 0 ? Math.round((stats.claimed / stats.total) * 100) : 0}%</span>
            </div>
            <p className="summary-note">
              We have successfully reunited <strong>{stats.claimed}</strong> items with their owners!
            </p>
            <div className="illustration">
               🤝
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
