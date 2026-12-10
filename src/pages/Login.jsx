
import { useState } from 'react';

function Login({ onLogin, loading = false, error = '' }) {
  const [mode, setMode] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    onLogin?.({
      type: mode,
      name,
      email,
      password
    });
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="brand-icon">E</div>
          <h2>EduMind AI</h2>
        </div>

        <div className="login-hero">
          <span className="welcome-tag">LEARN SMARTER WITH AI</span>
          <h1>Your Learning Journey Starts Here.</h1>
          <p>
            Organize your study materials, understand concepts
            and improve your learning with your AI-powered study partner.
          </p>

          <div className="login-features">
            <div>✓ AI-powered PDF summaries</div>
            <div>✓ Smart question and answer assistant</div>
            <div>✓ Personalized practice quizzes</div>
          </div>
        </div>

        <p className="login-copyright">
          © 2026 EduMind AI. All rights reserved.
        </p>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-card-heading">
            <span className="login-small-tag">WELCOME TO EDUMIND</span>
            <h2>
              {mode === 'register'
                ? 'Create your account'
                : mode === 'admin'
                  ? 'Admin Login'
                  : 'Welcome back!'}
            </h2>
            <p>
              {mode === 'register'
                ? 'Register to start your learning journey.'
                : 'Enter your details to continue.'}
            </p>
          </div>

          <div className="login-tabs">
            <button
              type="button"
              className={mode !== 'admin' ? 'selected' : ''}
              onClick={() => setMode('student')}
            >
              Student
            </button>

            <button
              type="button"
              className={mode === 'admin' ? 'selected' : ''}
              onClick={() => setMode('admin')}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="login-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="login-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              className="login-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'register'
                  ? 'Create Account'
                  : 'Sign In'}
              {!loading && <span>→</span>}
            </button>
          </form>

          {mode !== 'admin' && (
            <p className="login-switch">
              {mode === 'register'
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() =>
                  setMode(mode === 'register' ? 'student' : 'register')
                }
              >
                {mode === 'register' ? 'Sign In' : 'Create Account'}
              </button>
            </p>
          )}

          {mode === 'admin' && (
            <p className="admin-note">
              Authorized administrators only.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
