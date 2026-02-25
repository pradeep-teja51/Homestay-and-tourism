import React from 'react';
import { MapPin, Star, Plus, ThumbsUp } from 'lucide-react';

const GuideDashboard = () => {
    return (
        <div className="dashboard container section-padding">
            <div className="dashboard-header">
                <h1>Guide Portal</h1>
                <p>Share local insights and hidden gems with travellers.</p>
            </div>

            <div className="guide-actions mb-40">
                <button className="btn btn-primary">
                    <Plus size={20} />
                    <span>Add New Attraction</span>
                </button>
            </div>

            <div className="insights-grid grid grid-cols-2">
                <div className="insight-card">
                    <div className="insight-image">
                        <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf" alt="Abbey Falls" />
                    </div>
                    <div className="insight-content">
                        <div className="flex justify-between">
                            <h3>Abbey Falls Insights</h3>
                            <div className="rating">
                                <Star size={16} fill="var(--secondary)" color="var(--secondary)" />
                                <span>4.8</span>
                            </div>
                        </div>
                        <p className="mt-10">Recommend visiting early morning to avoid crowds and get the best light for photography.</p>
                        <div className="insight-stats">
                            <span><ThumbsUp size={14} /> 124 Helpful votes</span>
                            <span><MapPin size={14} /> Coorg</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .grid-cols-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .insight-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow);
          display: flex;
        }

        .insight-image {
          width: 200px;
        }

        .insight-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .insight-content {
          padding: 24px;
          flex: 1;
        }

        .mt-10 { margin-top: 10px; }

        .insight-stats {
          margin-top: 20px;
          display: flex;
          gap: 20px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .insight-stats span {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 768px) {
          .insight-card { flex-direction: column; }
          .insight-image { width: 100%; height: 180px; }
        }
      `}</style>
        </div>
    );
};

export default GuideDashboard;
