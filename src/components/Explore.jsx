
import React, { useState } from 'react';

function Explore() {
  const [selectedHotel, setSelectedHotel] = useState(null);

  const hotels = [
    {
      name: 'Taj Lake Palace',
      location: 'Udaipur',
      price: '₹55,999',
      image: 'Taj lake.jpg',
      description: 'Experience a comfortable and luxurious stay in the heart of Udaipur. Perfect for families and business travellers.',
      facilities: ['Free Wi-Fi', 'Swimming Pool', 'Restaurant', 'Air Conditioning', 'Room Service']
    },
    {
      name: 'Radisson Hotel',
      location: 'Agra',
      price: '₹13,500',
      image: 'Radisson.jpg',
      description: 'Enjoy a peaceful beachside holiday with beautiful views, relaxing rooms and delicious food.',
      facilities: ['Beach Access', 'Swimming Pool', 'Free Wi-Fi', 'Restaurant', 'Spa']
    },
    {
      name: 'Royal Garden Hotel',
      location: 'Bangalore',
      price: '₹20,000',
      image: 'Royal.jpg',
      description: 'A modern hotel surrounded by beautiful gardens, offering a relaxing atmosphere and excellent hospitality.',
      facilities: ['Garden View', 'Free Wi-Fi', 'Gym', 'Restaurant', 'Parking']
    },
    {
      name: 'The Peninsula Shanghai',
      location: 'China',
      price: '₹35,999',
      image: 'Peninsula.jpg',
      description: 'Escape to the hills and enjoy fresh mountain air, scenic landscapes and a peaceful stay.',
      facilities: ['Mountain View', 'Campfire Area', 'Free Wi-Fi', 'Restaurant', 'Parking']
    },
    {
      name: 'Sunrise Luxury Resort',
      location: 'Maldives',
      price: '₹12,000',
      image: 'Sunrise.jpg',
      description: 'Relax in a premium resort surrounded by nature, tea gardens and beautiful hill views.',
      facilities: ['Tea Garden View', 'Swimming Pool', 'Spa', 'Restaurant', 'Free Wi-Fi']
    },
    {
      name: 'Green Valley Hotel',
      location: 'Coorg',
      price: '₹9,800',
      image: 'Green Valley.jpg',
      description: 'A cosy getaway surrounded by greenery. Ideal for couples, families and nature lovers.',
      facilities: ['Nature View', 'Free Wi-Fi', 'Restaurant', 'Parking', 'Room Service']
    },
    {
      name: 'Royal Zanzibar Beach Resort',
      location: 'South Korea',
      price: '₹65,200',
      image: 'Royal Beach.jpg',
      description: 'Enjoy a refreshing coastal holiday with comfortable rooms and easy access to nearby beaches.',
      facilities: ['Beach Access', 'Restaurant', 'Swimming Pool', 'Free Wi-Fi', 'Parking']
    },
    {
      name: 'City Comfort Hotel',
      location: 'Hyderabad',
      price: '₹7,990',
      image: 'City.jpg',
      description: 'A convenient and comfortable city hotel for travellers looking for a relaxing stay at an affordable price.',
      facilities: ['Free Wi-Fi', 'Air Conditioning', 'Restaurant', 'Room Service', 'Parking']
    }
  ];

  return (
    <section id="explore" className="explore-section py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="explore-title">Explore Our Hotels</h2>
          <p>Discover beautiful stays for your perfect getaway.</p>
        </div>

        <div className="row g-4">
          {hotels.map((hotel, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="card hotel-card h-100 shadow-sm">

                <img
                  src={hotel.image}
                  className="card-img-top hotel-image"
                  alt={hotel.name}
                />

                <div className="card-body">
                  <h5 className="card-title">{hotel.name}</h5>

                  <p className="text-muted mb-2">
                    📍 {hotel.location}
                  </p>

                  <h5 className="hotel-price">
                    {hotel.price}
                    <small> / night</small>
                  </h5>

                  <button
                    className="btn hotel-view-btn w-100 mt-3"
                    onClick={() => setSelectedHotel(hotel)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOTEL DETAILS POPUP */}
      {selectedHotel && (
        <div className="hotel-modal-overlay"
          onClick={() => setSelectedHotel(null)}>

          <div
            className="hotel-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="hotel-modal-close"
              onClick={() => setSelectedHotel(null)}
            >
              ×
            </button>

            <img
              src={selectedHotel.image}
              alt={selectedHotel.name}
              className="hotel-modal-image"
            />

            <div className="hotel-modal-content">
              <h2>{selectedHotel.name}</h2>

              <p className="text-muted">
                📍 {selectedHotel.location}
              </p>

              <h4 className="hotel-price">
                {selectedHotel.price} <small>/ night</small>
              </h4>

              <hr />

              <h5>About This Hotel</h5>
              <p>{selectedHotel.description}</p>

              <h5>Facilities & Amenities</h5>

              <ul className="hotel-facilities">
                {selectedHotel.facilities.map((facility, index) => (
                  <li key={index}>✓ {facility}</li>
                ))}
              </ul>

              <p><strong>Check-in:</strong> 12:00 PM</p>
              <p><strong>Check-out:</strong> 11:00 AM</p>

              <button
                className="btn hotel-view-btn w-100"
                onClick={() => setSelectedHotel(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Explore;
