
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    alert('Login successful! Welcome to STAYORA');
    navigate('/');
  };

  return (
    <section className="login-section py-5">

      {/* Back Arrow */}
      

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">

            <div className="card login-card shadow-lg border-0">
              <div className="card-body p-4 p-md-5">

                {/* Heading */}
                <div className="text-center mb-4">
                  <h2 className="login-logo">
                    STAYORA<span></span>
                  </h2>

                  <h3 className="mt-3">
                    Welcome Back!
                  </h3>

                  <p className="text-muted">
                    Login to continue your journey.
                  </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin}>

                  <div className="mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      className="form-control form-control-lg"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>

                  <Link to="/" className="back-home-btn">
                    <span>←</span> Back to Home
                  </Link>

                </form>

                {/* Register Link */}
                <div className="text-center mt-4">
                  <p>
                    Don't have an account?
                    {' '}
                    <Link to="/register" className="auth-link">
                      Register Now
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

export default Login;
