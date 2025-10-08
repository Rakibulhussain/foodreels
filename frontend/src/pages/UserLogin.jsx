import React from 'react';
// changed import: load the page-specific css that re-uses shared theme
import '../styles/UserLogin.css';
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';


export default function UserLogin() {
  const navigate = useNavigate();

 async function handleSubmit(e) {
  e.preventDefault()
  try {
    // BEFORE: axios.post('http://localhost:3000/api/auth/login', { email, password }, { withCredentials: true })
    // AFTER: use relative path; baseURL is set in main.jsx
    const res = await axios.post('/api/auth/login', { email, password })
    if (res.status === 200) {
      navigate('/', { replace: true })
    }
  } catch (err) {
    console.error('Login error', err)
  }
};

  return (
    <form className="user-login-container" onSubmit={handleSubmit}>
         <h2>   
              <Link className="link" to="/foodPatner/login"> Sign In As a Food Partner</Link>

      </h2>

      <h2>User Login</h2>
      <label htmlFor="user-email">Email</label>
      <input id="user-email" type="email" autoComplete="email" required />
      <label htmlFor="user-password">Password</label>
      <input id="user-password" type="password" autoComplete="current-password" required />
      <button type="submit">Login</button>
      <Link className="link" to="/user/register">Don't have an account? Register</Link>
    </form>
  );
}
