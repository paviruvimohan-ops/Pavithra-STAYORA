
import React, { useState } from 'react';

function HotelCRUD() {

  const [hotels, setHotels] = useState(() => {
    const savedHotels = localStorage.getItem('hotels');
    return savedHotels ? JSON.parse(savedHotels) : [
      {
        id: 1,
        name: 'Grand Palace Hotel',
        location: 'Chennai',
        price: 2500,
        rooms: 20
      },
      {
        id: 2,
        name: 'Ocean View Resort',
        location: 'Goa',
        price: 3500,
        rooms: 15
      }
    ];
  });

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    price: '',
    rooms: ''
  });

  const [editId, setEditId] = useState(null);

  // Save hotel data
  const saveHotels = (updatedHotels) => {
    setHotels(updatedHotels);
    localStorage.setItem('hotels', JSON.stringify(updatedHotels));
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add and Update hotel
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      const updatedHotels = hotels.map((hotel) =>
        hotel.id === editId
          ? { ...formData, id: editId,
              price: Number(formData.price),
              rooms: Number(formData.rooms) }
          : hotel
      );

      saveHotels(updatedHotels);
      setEditId(null);
      alert('Hotel updated successfully!');
    } else {
      const newHotel = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price),
        rooms: Number(formData.rooms)
      };

      saveHotels([...hotels, newHotel]);
      alert('Hotel added successfully!');
    }

    setFormData({
      name: '',
      location: '',
      price: '',
      rooms: ''
    });
  };

  // Edit hotel
  const handleEdit = (hotel) => {
    setFormData({
      name: hotel.name,
      location: hotel.location,
      price: hotel.price,
      rooms: hotel.rooms
    });

    setEditId(hotel.id);
  };

  // Delete hotel
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      const updatedHotels = hotels.filter(
        (hotel) => hotel.id !== id
      );

      saveHotels(updatedHotels);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);
    setFormData({
      name: '',
      location: '',
      price: '',
      rooms: ''
    });
  };

  return (
    <section id="manage" className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">Hotel Management</h2>
        <p className="text-muted">
          Add, view, edit and delete hotel details.
        </p>
      </div>

      {/* Hotel Form */}
      <div className="card shadow p-4 mb-5">

        <h4 className="mb-4">
          {editId !== null ? 'Edit Hotel' : 'Add New Hotel'}
        </h4>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Hotel Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter hotel name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Price Per Night (₹)</label>
              <input
                type="number"
                name="price"
                className="form-control"
                placeholder="Enter price"
                min="1"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Available Rooms</label>
              <input
                type="number"
                name="rooms"
                className="form-control"
                placeholder="Enter room count"
                min="0"
                value={formData.rooms}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button type="submit" className="btn btn-warning px-4">
            {editId !== null ? 'Update Hotel' : 'Add Hotel'}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Hotel List */}
      <h4 className="fw-bold mb-3">Available Hotels</h4>

      <div className="table-responsive">

        <table className="table table-bordered table-hover text-center align-middle">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Hotel Name</th>
              <th>Location</th>
              <th>Price</th>
              <th>Rooms</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {hotels.length === 0 ? (
              <tr>
                <td colSpan="6">No hotels available.</td>
              </tr>
            ) : (

              hotels.map((hotel) => (
                <tr key={hotel.id}>
                  <td>{hotel.id}</td>
                  <td>{hotel.name}</td>
                  <td>{hotel.location}</td>
                  <td>₹{hotel.price}</td>
                  <td>{hotel.rooms}</td>

                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2 mb-1"
                      onClick={() => handleEdit(hotel)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm mb-1"
                      onClick={() => handleDelete(hotel.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default HotelCRUD;
