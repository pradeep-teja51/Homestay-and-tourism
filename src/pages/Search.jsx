import React, { useState } from 'react';
import {
  MapPin,
  Star,
  SlidersHorizontal,
  Tent,
  Castle,
  Trees,
  Waves,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const allStays = [
  { id: 1, name: "Green Valley Homestay", location: "Coorg, Karnataka", price: "2,500", rating: 4.8, type: "Farmhouse", icon: <Trees size={32} /> },
  { id: 2, name: "Mountain View Cabin", location: "Manali, Himachal", price: "3,500", rating: 4.9, type: "Cabin", icon: <Tent size={32} /> },
  { id: 3, name: "Coastal Zen House", location: "Varkala, Kerala", price: "2,800", rating: 4.7, type: "Villa", icon: <Waves size={32} /> },
  { id: 4, name: "The Heritage Suite", location: "Jaipur, Rajasthan", price: "4,200", rating: 4.6, type: "Heritage", icon: <Castle size={32} /> },
  { id: 5, name: "Tea Estate Bungalow", location: "Munnar, Kerala", price: "5,000", rating: 4.9, type: "Bungalow", icon: <Trees size={32} /> },
  { id: 6, name: "Forest Edge Lodge", location: "Jim Corbett, Uttarakhand", price: "3,100", rating: 4.5, type: "Lodge", icon: <Trees size={32} /> },
];

const Search = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Farmhouse', 'Cabin', 'Villa', 'Heritage', 'Bungalow', 'Lodge'];

  return (
    <div className="discovery-engine">
      <div className="container">
        <header className="engine-header">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="subtitle">Premium Discovery</span>
            <h1>Global <span className="text-gradient">Residences</span></h1>
          </motion.div>

          <div className="filter-shelf glass">
            <div className="chips-container">
              {filters.map(filter => (
                <button
                  key={filter}
                  className={`filter-chip-f ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <button className="shelf-action">
              <SlidersHorizontal size={18} />
              <span>Advanced</span>
            </button>
          </div>
        </header>

        <div className="discover-content">
          <div className="results-header-row">
            <p>{allStays.length} Exclusive Properties Found</p>
            <div className="sort-pill">Sorted by: Popularity</div>
          </div>

          <div className="discovery-grid">
            <AnimatePresence>
              {allStays.map((stay, idx) => (
                <motion.div
                  layout
                  key={stay.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="discover-card glass"
                >
                  <div className="card-top-f">
                    <div className="abstract-bg">
                      {stay.icon}
                    </div>
                    <div className="stay-meta-pill">{stay.type}</div>
                  </div>

                  <div className="card-body-f">
                    <div className="title-row-f">
                      <h3>{stay.name}</h3>
                      <div className="rating-f">
                        <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                        <span>{stay.rating}</span>
                      </div>
                    </div>
                    <p className="loc-flex"><MapPin size={14} /> {stay.location}</p>

                    <div className="footer-f">
                      <div className="price-stack">
                        <span className="val">₹{stay.price}</span>
                        <span className="unit">per night</span>
                      </div>
                      <button className="book-btn-f">
                        <span>Details</span>
                        <Navigation size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style jsx>{`
                .discovery-engine {
                    padding: 120px 0 80px;
                    background: var(--bg);
                    min-height: 100vh;
                }

                .engine-header { margin-bottom: 60px; text-align: center; }
                .subtitle { color: var(--secondary); font-weight: 800; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 2px; display: block; margin-bottom: 10px; }
                .engine-header h1 { font-size: 3.5rem; margin-bottom: 40px; }

                .filter-shelf {
                    max-width: 900px;
                    margin: 0 auto;
                    padding: 12px;
                    border-radius: var(--radius-full);
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .chips-container { flex: 1; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
                .chips-container::-webkit-scrollbar { display: none; }

                .filter-chip-f {
                    padding: 10px 22px;
                    border-radius: var(--radius-full);
                    background: transparent;
                    border: 1px solid var(--border);
                    white-space: nowrap;
                    font-weight: 600;
                    color: var(--text-muted);
                    font-size: 0.9rem;
                    transition: var(--transition);
                }

                .filter-chip-f.active { background: var(--primary); color: white; border-color: var(--primary); box-shadow: 0 5px 15px rgba(27, 67, 50, 0.2); }
                .filter-chip-f:hover:not(.active) { background: var(--bg); border-color: var(--secondary); }

                .shelf-action { display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--primary); padding: 0 20px; border-left: 2px solid var(--border); background: none; }

                .discover-content { margin-top: 60px; }
                .results-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; font-weight: 600; color: var(--text-muted); }
                .sort-pill { background: var(--white); padding: 6px 16px; border-radius: var(--radius-full); border: 1px solid var(--border); font-size: 0.85rem; }

                .discovery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 30px; }
                
                .discover-card {
                    padding: 0;
                    border-radius: var(--radius-lg);
                    border: 1px solid var(--border);
                    transition: var(--transition);
                    overflow: hidden;
                    cursor: pointer;
                }

                .discover-card:hover { transform: translateY(-10px); box-shadow: var(--shadow-lg); border-color: var(--secondary); }

                .card-top-f {
                    height: 180px;
                    background: var(--primary-dark);
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .abstract-bg { color: var(--secondary); opacity: 0.8; transform: scale(1.5); }
                .stay-meta-pill { position: absolute; top: 20px; right: 20px; background: rgba(0,0,0,0.3); backdrop-filter: blur(10px); color: white; padding: 6px 14px; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 700; border: 1px solid rgba(255,255,255,0.1); }

                .card-body-f { padding: 30px; }
                .title-row-f { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
                .title-row-f h3 { font-size: 1.4rem; color: var(--primary-dark); }
                .rating-f { display: flex; align-items: center; gap: 5px; font-weight: 800; color: var(--text); }

                .loc-flex { display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: 0.95rem; margin-bottom: 30px; font-weight: 500; }

                .footer-f { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 25px; }
                .price-stack { display: flex; flex-direction: column; }
                .price-stack .val { font-size: 1.5rem; font-weight: 800; color: var(--primary); }
                .price-stack .unit { font-size: 0.8rem; color: var(--text-muted); }

                .book-btn-f {
                    background: var(--bg);
                    color: var(--primary);
                    padding: 12px 24px;
                    border-radius: var(--radius-md);
                    font-weight: 800;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: var(--transition);
                }

                .discover-card:hover .book-btn-f { background: var(--primary); color: white; }

                @media (max-width: 800px) {
                    .discovery-grid { grid-template-columns: 1fr; }
                    .engine-header h1 { font-size: 2.5rem; }
                    .filter-shelf { border-radius: var(--radius-lg); flex-direction: column; }
                    .shelf-action { border: none; padding-top: 15px; border-top: 1px solid var(--border); width: 100%; justify-content: center; }
                }
            `}</style>
    </div>
  );
};

export default Search;
