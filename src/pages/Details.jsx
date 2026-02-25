import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Wifi, Coffee, Wind, Utensils, CheckCircle, Calendar } from 'lucide-react';

const Details = () => {
    const { id } = useParams();

    // Mock data for a single stay
    const stay = {
        name: "Green Valley Homestay",
        location: "Coorg, Karnataka",
        rating: 4.8,
        reviews: 124,
        price: 2500,
        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
        ],
        description: "Welcome to Green Valley Homestay, nestled in the heart of coffee plantations. Experience authentic Kodava hospitality and local cuisine prepared with love.",
        amenities: [
            { name: "Coffee Plantation", icon: <Coffee size={20} /> },
            { name: "Free Wifi", icon: <Wifi size={20} /> },
            { name: "Mountain View", icon: <Wind size={20} /> },
            { name: "Authentic Food", icon: <Utensils size={20} /> }
        ]
    };

    return (
        <div className="details-page container section-padding">
            <div className="breadcrumb">
                <span>Explore</span> / <span>Stays</span> / <span>{stay.name}</span>
            </div>

            <h1 className="details-title">{stay.name}</h1>
            <div className="details-meta">
                <div className="meta-item rating">
                    <Star size={16} fill="var(--secondary)" color="var(--secondary)" />
                    <span>{stay.rating} ({stay.reviews} reviews)</span>
                </div>
                <div className="meta-item location">
                    <MapPin size={16} />
                    <span>{stay.location}</span>
                </div>
            </div>

            <div className="image-gallery">
                <div className="main-image">
                    <img src={stay.images[0]} alt="Main" />
                </div>
                <div className="side-images">
                    <img src={stay.images[1]} alt="Side 1" />
                    <img src={stay.images[2]} alt="Side 2" />
                </div>
            </div>

            <div className="details-grid">
                <div className="details-info">
                    <div className="description-section">
                        <h2>About this stay</h2>
                        <p>{stay.description}</p>
                    </div>

                    <div className="amenities-section">
                        <h2>What this place offers</h2>
                        <div className="amenities-grid">
                            {stay.amenities.map((item, idx) => (
                                <div key={idx} className="amenity-item">
                                    {item.icon}
                                    <span>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="house-rules">
                        <h2>House Rules</h2>
                        <ul>
                            <li><CheckCircle size={16} /> Check-in: 12:00 PM - 8:00 PM</li>
                            <li><CheckCircle size={16} /> Checkout: 11:00 AM</li>
                            <li><CheckCircle size={16} /> No smoking</li>
                            <li><CheckCircle size={16} /> Pets allowed</li>
                        </ul>
                    </div>
                </div>

                <div className="booking-card-container">
                    <div className="booking-card">
                        <div className="card-header">
                            <h3>₹{stay.price} <span>/ night</span></h3>
                            <div className="rating">
                                <Star size={14} fill="currentColor" />
                                <span>{stay.rating}</span>
                            </div>
                        </div>

                        <div className="booking-form">
                            <div className="input-group">
                                <label>Check-in</label>
                                <input type="date" />
                            </div>
                            <div className="input-group">
                                <label>Guests</label>
                                <select>
                                    <option>1 Guest</option>
                                    <option>2 Guests</option>
                                    <option>3 Guests</option>
                                </select>
                            </div>
                            <button className="btn btn-primary booking-btn">Reserve Stay</button>
                        </div>

                        <p className="hint">You won't be charged yet</p>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .details-page { padding-top: 20px; }
        .breadcrumb { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 20px; }
        .details-title { font-size: 2.5rem; margin-bottom: 12px; }
        .details-meta { display: flex; gap: 24px; margin-bottom: 32px; }
        .meta-item { display: flex; align-items: center; gap: 6px; font-weight: 500; }

        .image-gallery {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 12px;
          height: 500px;
          margin-bottom: 48px;
          border-radius: 20px;
          overflow: hidden;
        }

        .main-image img, .side-images img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .side-images {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 12px;
        }

        .details-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 64px;
        }

        h2 { font-size: 1.5rem; margin-bottom: 24px; color: var(--primary); }
        .description-section p { font-size: 1.1rem; color: #444; margin-bottom: 40px; }

        .amenities-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 40px;
        }

        .amenity-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #444;
        }

        .house-rules ul { list-style: none; }
        .house-rules li {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          color: #444;
        }
        .house-rules li svg { color: var(--primary); }

        .booking-card {
           background: white;
           border-radius: 20px;
           padding: 30px;
           box-shadow: 0 8px 30px rgba(0,0,0,0.1);
           border: 1px solid #eee;
           position: sticky;
           top: 120px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .card-header h3 { font-size: 1.5rem; }
        .card-header h3 span { font-size: 1rem; font-weight: 400; color: var(--text-muted); }

        .booking-form { display: grid; gap: 16px; }
        .input-group { display: flex; flex-direction: column; gap: 6px; }
        .input-group label { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; }
        .input-group input, .input-group select {
           padding: 12px;
           border: 1px solid #ddd;
           border-radius: 8px;
        }

        .booking-btn { width: 100%; justify-content: center; padding: 15px; margin-top: 10px; }
        .hint { text-align: center; font-size: 0.9rem; color: var(--text-muted); margin-top: 15px; }

        @media (max-width: 992px) {
          .image-gallery { height: 300px; }
          .details-grid { grid-template-columns: 1fr; }
          .booking-card { position: static; }
        }
      `}</style>
        </div>
    );
};

export default Details;
