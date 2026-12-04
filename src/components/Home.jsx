
import React from 'react';

function Home() {
  return (
    <section
      id="home"
      className="container-fluid text-white d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "85vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945')`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      <div className="container">

        <h1 className="display-3 fw-bold">
          Welcome to STAYORA
        </h1>

        <h2 className="fw-semibold mt-3">
          Find Your Perfect Stay
        </h2>

        <p className="fs-5 mt-3">
          Experience luxury, comfort and unforgettable moments.
          Book your perfect hotel at the best price.
        </p>

        <a
          href="#explore"
          className="btn btn-warning btn-lg mt-3 px-5"
        >
          Explore Hotels
        </a>

      </div>

    </section>
  );
}

export default Home;
