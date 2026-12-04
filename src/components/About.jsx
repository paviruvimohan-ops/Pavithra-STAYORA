
import React from 'react';

function About() {
  return (
    <section id="about" className="container py-5">
      <div className="row align-items-center">

        <div className="col-md-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="Stayora Hotel"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold mb-3">About STAYORA</h2>

          <p>
            Welcome to STAYORA! Discover comfortable and
            affordable hotels for your perfect stay.
          </p>

          <p>
            Our mission is to make hotel searching simple,
            convenient and enjoyable.
          </p>

          <h5>Why Choose Us?</h5>

          <ul>
            <li>Comfortable hotel options</li>
            <li>Affordable prices</li>
            <li>Easy hotel management</li>
            <li>Simple booking experience</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default About;
