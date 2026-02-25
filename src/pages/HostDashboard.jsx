import React from 'react';
import { Plus, BookOpen, MessageSquare, DollarSign, Calendar } from 'lucide-react';

const HostDashboard = () => {
    return (
        <div className="dashboard container section-padding">
            <div className="dashboard-header flex justify-between">
                <div>
                    <h1>Welcome Back, Host!</h1>
                    <p>You have 3 upcoming bookings this week.</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={20} />
                    <span>Add New Stay</span>
                </button>
            </div>

            <div className="grid grid-cols-4">
                <div className="stat-card">
                    <Calendar />
                    <div>
                        <h3>24</h3>
                        <p>Total Bookings</p>
                    </div>
                </div>
                <div className="stat-card">
                    <DollarSign />
                    <div>
                        <h3>₹45,200</h3>
                        <p>Earnings</p>
                    </div>
                </div>
                <div className="stat-card">
                    <MessageSquare />
                    <div>
                        <h3>12</h3>
                        <p>New Messages</p>
                    </div>
                </div>
                <div className="stat-card">
                    <BookOpen />
                    <div>
                        <h3>4.9</h3>
                        <p>Guest Rating</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-sections">
                <div className="section-card">
                    <h3>Manage Your Stays</h3>
                    <div className="stay-list-item">
                        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef" alt="Stay" />
                        <div className="item-details">
                            <h4>Green Valley Homestay</h4>
                            <p>Coorg, Karnataka</p>
                        </div>
                        <div className="item-status">
                            <span className="badge success">Live</span>
                        </div>
                        <button className="btn btn-outline btn-sm">Manage</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .grid-cols-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin: 40px 0;
        }

        .dashboard-header {
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .stat-card {
           background: white;
           padding: 20px;
           border-radius: 12px;
           box-shadow: var(--shadow);
           display: flex;
           align-items: center;
           gap: 15px;
        }

        .stat-card svg {
           color: var(--primary);
        }

        .section-card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: var(--shadow);
        }

        .stay-list-item {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 20px;
          padding: 15px;
          border: 1px solid #eee;
          border-radius: 8px;
        }

        .stay-list-item img {
          width: 80px;
          height: 60px;
          border-radius: 4px;
          object-fit: cover;
        }

        .item-details { flex: 1; }
        .item-details h4 { margin-bottom: 4px; }
        .item-details p { color: var(--text-muted); font-size: 0.9rem; }

        .badge.success {
          background: #e6f4ea;
          color: #1e8e3e;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          margin-right: 20px;
        }
      `}</style>
        </div>
    );
};

export default HostDashboard;
