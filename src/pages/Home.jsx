import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Navigation,
  Hotel,
  Compass,
  ArrowLeft,
  ArrowRight,
  Globe,
  Wind,
  Sparkles,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const predefinedCities = {
  "Agra": {
    name: "Agra, India",
    description: "Home of the iconic Taj Mahal and rich Mughal heritage.",
    attractions: [
      { name: "Taj Mahal", desc: "Crown of Palaces, ivory-white marble mausoleum.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Taj+Mahal+Agra" },
      { name: "Agra Fort", desc: "Historical fort residence of the Mughal Dynasty.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Agra+Fort" },
      { name: "Mehtab Bagh", desc: "Moonlight Garden complex with Taj views.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mehtab+Bagh" },
      { name: "Itimad-ud-Daulah", desc: "Known as Baby Taj, a beautiful marble tomb.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Itimad-ud-Daulah" },
    ],
    hotels: [
      { name: "The Oberoi Amarvilas", price: "₹45,000+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Oberoi+Amarvilas+Agra" },
      { name: "ITC Mughal", price: "₹12,000+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=ITC+Mughal+Agra" },
      { name: "Courtyard by Marriott", price: "₹8,000+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Courtyard+Marriott+Agra" },
    ]
  },
  "Paris": {
    name: "Paris, France",
    description: "The city of light, fashion, and world-class gastronomy.",
    attractions: [
      { name: "Eiffel Tower", desc: "Iron lattice tower and global cultural icon.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Eiffel+Tower+Paris" },
      { name: "Louvre Museum", desc: "The world's largest art museum and historic monument.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Louvre+Museum+Paris" },
      { name: "Notre-Dame Cathedral", desc: "Masterpiece of French Gothic architecture.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Notre+Dame+Paris" },
      { name: "Arc de Triomphe", desc: "Monumental arch honoring those who fought for France.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Arc+de+Triomphe+Paris" },
    ],
    hotels: [
      { name: "Ritz Paris", price: "€1,200+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ritz+Paris" },
      { name: "Hôtel Plaza Athénée", price: "€950+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Plaza+Athenee+Paris" },
      { name: "Le Meurice", price: "€880+", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Le+Meurice+Paris" },
    ]
  }
};

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCity, setActiveCity] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const generateCityData = (name) => {
    setIsSearching(true);
    setTimeout(() => {
      const key = Object.keys(predefinedCities).find(k => k.toLowerCase() === name.toLowerCase());
      if (key) {
        setActiveCity(predefinedCities[key]);
      } else {
        setActiveCity({
          name: `${name.charAt(0).toUpperCase() + name.slice(1)}`,
          description: `Exploring the hidden gems and local wonders of ${name}.`,
          attractions: [
            { name: `${name} Landmarks`, desc: "Historical and cultural center points.", mapsUrl: `https://www.google.com/maps/search/?api=1&query=${name}+attractions` },
            { name: `${name} Museums`, desc: "Art, history, and local heritage hubs.", mapsUrl: `https://www.google.com/maps/search/?api=1&query=${name}+museums` },
            { name: `Scenic ${name} Parks`, desc: "Natural beauty and outdoor public spaces.", mapsUrl: `https://www.google.com/maps/search/?api=1&query=${name}+parks` },
            { name: `${name} Local Market`, desc: "Authenticated local shopping experience.", mapsUrl: `https://www.google.com/maps/search/?api=1&query=${name}+markets` },
          ],
          hotels: [
            { name: `Luxury Stay in ${name}`, price: "Top Rated", mapsUrl: `https://www.google.com/maps/search/?api=1&query=best+hotels+in+${name}` },
            { name: `${name} Heritage Resort`, price: "Premier", mapsUrl: `https://www.google.com/maps/search/?api=1&query=heritage+resort+in+${name}` },
            { name: `Boutique ${name} Inn`, price: "Comfort", mapsUrl: `https://www.google.com/maps/search/?api=1&query=boutique+hotels+in+${name}` },
          ]
        });
      }
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="home-container">
      {/* Dynamic Background */}
      <div className="bg-decorator">
        <Wind className="wind-icon float-animation" />
        <Globe className="globe-icon-bg" />
      </div>

      <main className="main-content">
        <section className="dashboard-frame glass">
          <div className="dashboard-sidebar">
            <div className="brand-section">
              <Zap className="brand-bolt" />
              <h2>Wayfinder</h2>
            </div>

            <div className="search-section">
              <div className="search-input-wrapper">
                <Search className="s-icon" size={20} />
                <input
                  type="text"
                  placeholder="Where to next?"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && generateCityData(searchTerm)}
                />
                <button className="search-act-btn" onClick={() => generateCityData(searchTerm)}>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="sidebar-footer">
              <div className="stat-card">
                <Sparkles size={16} />
                <span>AI-Engine Active</span>
              </div>
              <p>Discovering exactly 4 attractions and 3 stays for any destination.</p>
            </div>
          </div>

          <div className="dashboard-view-area">
            <AnimatePresence mode="wait">
              {isSearching ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="loader-view"
                >
                  <div className="loading-spinner"></div>
                  <p>Processing Global Directions...</p>
                </motion.div>
              ) : activeCity ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="results-container-framework"
                >
                  <div className="results-hero">
                    <button className="close-results" onClick={() => setActiveCity(null)}>
                      <ArrowLeft size={16} /> Dashboard
                    </button>
                    <div className="hero-text-block">
                      <span className="location-tag"><MapPin size={14} /> Global Database</span>
                      <h1>{activeCity.name}</h1>
                      <p>{activeCity.description}</p>
                    </div>
                  </div>

                  <div className="framework-grid">
                    <div className="grid-col main-col">
                      <div className="col-header-row">
                        <Compass className="icon-gold" />
                        <h3>Curated Attractions</h3>
                      </div>
                      <div className="attraction-cards">
                        {activeCity.attractions.map((item, idx) => (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="framework-card"
                            onClick={() => window.open(item.mapsUrl, '_blank')}
                          >
                            <div className="card-num">0{idx + 1}</div>
                            <div className="card-info">
                              <h4>{item.name}</h4>
                              <p>{item.desc}</p>
                            </div>
                            <Navigation className="nav-arrow-f" size={18} />
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="grid-col side-col">
                      <div className="col-header-row">
                        <Hotel className="icon-gold" />
                        <h3>Premium Stays</h3>
                      </div>
                      <div className="hotel-stack">
                        {activeCity.hotels.map((hotel, idx) => (
                          <motion.div
                            key={hotel.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + (idx * 0.1) }}
                            className="hotel-item-f"
                            onClick={() => window.open(hotel.mapsUrl, '_blank')}
                          >
                            <div className="hotel-meta">
                              <h4>{hotel.name}</h4>
                              <span className="price-f">{hotel.price}</span>
                            </div>
                            <button className="direct-btn">Directions</button>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="empty-view-f"
                >
                  <div className="empty-content">
                    <Zap size={64} className="empty-icon-f" />
                    <h1>Start Your Journey</h1>
                    <p>Search any city worldwide. We provide direct directions to 4 tourist spots and 3 places to stay instantly.</p>
                    <div className="popular-tags">
                      {['Mumbai', 'London', 'Kyoto', 'Agra', 'Paris'].map(tag => (
                        <button key={tag} onClick={() => generateCityData(tag)}>#{tag}</button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <style jsx>{`
        .home-container {
          min-height: 100vh;
          background: var(--bg);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .bg-decorator {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .wind-icon { position: absolute; top: 10%; right: 10%; color: var(--accent); opacity: 0.3; width: 120px; height: 120px; }
        .globe-icon-bg { position: absolute; bottom: -100px; left: -100px; color: var(--primary); opacity: 0.03; width: 600px; height: 600px; }

        .dashboard-frame {
          width: 100%;
          max-width: 1240px;
          height: 85vh;
          z-index: 10;
          display: flex;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border);
        }

        /* Sidebar Styling */
        .dashboard-sidebar {
          width: 380px;
          background: var(--primary-dark);
          color: white;
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        .brand-section { display: flex; align-items: center; gap: 15px; }
        .brand-bolt { color: var(--secondary); fill: var(--secondary); }
        .brand-section h2 { color: white; font-size: 1.8rem; margin: 0; }

        .search-input-wrapper {
          position: relative;
          background: rgba(255,255,255,0.05);
          border-radius: var(--radius-md);
          padding: 5px;
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          transition: var(--transition);
        }

        .search-input-wrapper:focus-within { background: rgba(255,255,255,0.1); border-color: var(--secondary); }

        .s-icon { margin-left: 15px; color: rgba(255,255,255,0.4); }
        .search-input-wrapper input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          padding: 15px;
          color: white;
          font-family: inherit;
          font-size: 1.1rem;
        }

        .search-act-btn {
          background: var(--secondary);
          color: white;
          width: 45px;
          height: 45px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .sidebar-footer { margin-top: auto; }
        .stat-card {
          background: rgba(212, 163, 115, 0.15);
          color: var(--secondary);
          padding: 10px 15px;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }
        .sidebar-footer p { font-size: 0.9rem; opacity: 0.6; line-height: 1.4; }

        /* View Area Styling */
        .dashboard-view-area {
          flex: 1;
          background: white;
          overflow-y: auto;
          position: relative;
          scrollbar-width: thin;
        }

        .empty-view-f {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
        }

        .empty-icon-f { color: var(--secondary); margin-bottom: 30px; opacity: 0.8; }
        .empty-content h1 { font-size: 3rem; margin-bottom: 20px; }
        .empty-content p { max-width: 500px; color: var(--text-muted); font-size: 1.1rem; margin-bottom: 40px; }
        
        .popular-tags { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
        .popular-tags button {
          background: var(--bg);
          border: 1px solid var(--border);
          padding: 8px 16px;
          border-radius: var(--radius-full);
          font-weight: 600;
          color: var(--text-muted);
          transition: var(--transition);
        }
        .popular-tags button:hover { background: var(--secondary-light); border-color: var(--secondary); color: var(--primary); }

        .loader-view { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; }
        .loading-spinner { width: 50px; height: 50px; border: 4px solid var(--bg); border-top-color: var(--secondary); border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Results Framework */
        .results-container-framework { padding: 40px; }
        .results-hero { margin-bottom: 60px; }
        .close-results {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-weight: 700;
          background: var(--bg);
          border: none;
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          margin-bottom: 30px;
        }

        .location-tag { color: var(--secondary); font-weight: 800; font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase; display: flex; align-items: center; gap: 5px; margin-bottom: 10px; }
        .hero-text-block h1 { font-size: 4rem; margin-bottom: 15px; }
        .hero-text-block p { font-size: 1.25rem; color: var(--text-muted); max-width: 700px; }

        .framework-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 50px; }
        .col-header-row { display: flex; align-items: center; gap: 12px; margin-bottom: 30px; }
        .col-header-row h3 { font-size: 1.4rem; color: var(--text); }
        .icon-gold { color: var(--secondary); }

        .attraction-cards { display: grid; gap: 15px; }
        .framework-card {
          background: var(--bg);
          padding: 25px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 25px;
          cursor: pointer;
          transition: var(--transition);
          border: 1px solid transparent;
        }

        .framework-card:hover { background: white; border-color: var(--secondary); transform: translateX(10px); box-shadow: var(--shadow-md); }
        .card-num { font-size: 2rem; font-weight: 800; color: var(--accent); opacity: 0.5; }
        .card-info { flex: 1; }
        .card-info h4 { font-size: 1.2rem; margin-bottom: 5px; }
        .card-info p { font-size: 0.9rem; color: var(--text-muted); }
        .nav-arrow-f { color: var(--primary); opacity: 0; transition: var(--transition); }
        .framework-card:hover .nav-arrow-f { opacity: 1; transform: translateX(5px); }

        .hotel-stack { display: grid; gap: 15px; }
        .hotel-item-f {
          background: white;
          padding: 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .hotel-item-f:hover { border-color: var(--primary); transform: scale(1.02); box-shadow: var(--shadow-sm); }
        .hotel-meta h4 { font-size: 1.1rem; margin-bottom: 3px; }
        .price-f { font-size: 0.85rem; color: var(--secondary); font-weight: 700; }
        .direct-btn { background: var(--bg); color: var(--primary); padding: 8px 16px; border-radius: var(--radius-sm); font-weight: 700; font-size: 0.75rem; text-transform: uppercase; }
        .hotel-item-f:hover .direct-btn { background: var(--primary); color: white; }

        @media (max-width: 1100px) {
          .dashboard-frame { flex-direction: column; height: auto; }
          .dashboard-sidebar { width: 100%; height: auto; padding: 30px; gap: 30px; }
          .framework-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Home;
