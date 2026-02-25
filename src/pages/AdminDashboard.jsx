import React from 'react';
import { LayoutGrid, Users, Home, Map, Settings, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Homestays', value: '128', icon: <Home /> },
        { label: 'Active Tourists', value: '1,450', icon: <Users /> },
        { label: 'Local Guides', value: '42', icon: <Map /> },
        { label: 'Pending Approvals', value: '12', icon: <Settings /> },
    ];

    return (
        <div className="dashboard container section-padding">
            <div className="dashboard-header">
                <h1>Admin Control Panel</h1>
                <p>Manage listings, users, and platform settings.</p>
            </div>

            <div className="stats-grid">
                {stats.map((stat, i) => (
                    <div key={i} className="stat-card">
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="dashboard-content">
                <div className="table-container">
                    <div className="table-header">
                        <h2>Recent Homestay Listings</h2>
                        <button className="btn btn-primary btn-sm">Add New Listing</button>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Listing Name</th>
                                <th>Host</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Green Valley Homestay</td>
                                <td>John Doe</td>
                                <td>Coorg</td>
                                <td><span className="badge success">Active</span></td>
                                <td>
                                    <div className="actions">
                                        <button className="action-btn"><Edit size={16} /></button>
                                        <button className="action-btn delete"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>Mountain View Cabin</td>
                                <td>Sarah Smith</td>
                                <td>Manali</td>
                                <td><span className="badge pending">Pending</span></td>
                                <td>
                                    <div className="actions">
                                        <button className="action-btn"><Edit size={16} /></button>
                                        <button className="action-btn delete"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <style jsx>{`
        .dashboard-header {
          margin-bottom: 40px;
        }

        .dashboard-header h1 {
          color: var(--primary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }

        .stat-card {
          background: white;
          padding: 24px;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .stat-icon {
          background: #f1f4e8;
          color: var(--primary);
          padding: 12px;
          border-radius: 12px;
        }

        .stat-info h3 {
          font-size: 1.8rem;
          margin-bottom: 4px;
        }

        .stat-info p {
          color: var(--text-muted);
          font-weight: 500;
        }

        .table-container {
          background: white;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          overflow: hidden;
        }

        .table-header {
          padding: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #eee;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          text-align: left;
          padding: 16px 24px;
          background: #fafafa;
          color: var(--text-muted);
          font-weight: 600;
        }

        td {
          padding: 16px 24px;
          border-bottom: 1px solid #eee;
        }

        .badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .badge.success {
          background: #e6f4ea;
          color: #1e8e3e;
        }

        .badge.pending {
          background: #fef7e0;
          color: #f9ab00;
        }

        .actions {
          display: flex;
          gap: 12px;
        }

        .action-btn {
          background: #f5f5f5;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-btn.delete {
          color: #d93025;
        }

        .btn-sm {
          padding: 8px 16px;
          font-size: 0.9rem;
        }
      `}</style>
        </div>
    );
};

export default AdminDashboard;
