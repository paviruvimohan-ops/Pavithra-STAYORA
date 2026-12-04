
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Registration successful! Welcome to STAYORA');
    navigate('/login');
  };

  return (
    <section className="register-section py-5">

      

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">

            <div className="card register-card shadow-lg border-0">
              <div className="card-body p-4 p-md-5">

                <div className="text-center mb-4">
                  <h2 className="login-logo">
                    STAYORA<span></span>
                  </h2>

                  <h3 className="mt-3">Create Your Account</h3>

                  <p className="text-muted">
                    Join STAYORA and discover your perfect stay.
                  </p>
                </div>

                <form onSubmit={handleRegister}>

                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={6}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      minLength={6}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn stayora-submit-btn w-100"
                  >
                    Create Account
                  </button>

                  <Link to="/" className="back-home-btn">
                    <span>←</span> Back to Home
                  </Link>

                </form>

                <div className="text-center mt-4">
                  <p>
                    Already have an account?{' '}
                    <Link to="/login" className="auth-link">
                      Login
                    </Link>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

export default Register;
