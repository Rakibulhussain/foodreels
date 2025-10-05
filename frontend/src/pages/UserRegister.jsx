import React from 'react';
import '../styles/UserRegister.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function UserRegister() {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Fix: Access field values using the id names, not property names
    const fullName = e.target['user-fullname'].value;
    const email = e.target['user-email'].value;
    const password = e.target['user-password'].value;

    try {
      await axios.post(
        'http://localhost:3000/api/auth/user/register',
        { fullName, email, password },
        { withCredentials: true }
      );
    } catch (error) {
      console.error(error);
    }
    navigate('/');
  };

  return (
    <form className="user-register-container" onSubmit={handleSubmit}>
      <h2>
        <Link className="link" to="/foodPatner/login">
          Sign In As a Food Partner
        </Link>
      </h2>
      <h2>User Registration</h2>
      <label htmlFor="user-fullname">Full Name</label>
      <input id="user-fullname" type="text" autoComplete="name" required />
      <label htmlFor="user-email">Email</label>
      <input id="user-email" type="email" autoComplete="email" required />
      <label htmlFor="user-password">Password</label>
      <input id="user-password" type="password" autoComplete="new-password" required />
      <button type="submit">Register</button>
      <Link className="link" to="/user/login">
        Already a user? Sign In
      </Link>
    </form>
  );
}
