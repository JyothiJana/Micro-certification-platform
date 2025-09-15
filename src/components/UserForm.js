import React, { useState } from 'react';
import './UserForm.css'

const UserForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      setError("Please enter both name and email");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });

      if (!res.ok) {
        const text = await res.text();
        
        // If email already exists, show specific warning
        if (res.status === 400 && text.includes("Email already exists")) {
          throw new Error("Email already exists. Please use a different email.");
        }

        throw new Error(`Server error: ${res.status} - ${text}`);
      }

      const data = await res.json();
      console.log("✅ User created:", data);

      // Clear form
      setName('');
      setEmail('');

      // Pass user object {id, name, email} up to parent
      onSubmit(data);
    } catch (err) {
      console.error("❌ User creation failed:", err);
      setError(err.message || "Failed to create user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
        <h1 class="user-head">Sharpening your brain cells...</h1>
        <div class="input-container">
            <input
              class="inputs"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              required
            />
            <input
              class="inputs"
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
            <button type="submit" disabled={loading} class="button">
              {loading ? "Starting..." : "Take Quiz"}
            </button>
            {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

        </div>

    </form>
  );
};

export default UserForm;
