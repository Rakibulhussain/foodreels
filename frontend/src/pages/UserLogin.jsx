import React from 'react';
// changed import: load the page-specific css that re-uses shared theme
import '../styles/UserLogin.css';
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';


export default function UserLogin() {
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  const email = e.target['user-email'].value;
  const password = e.target['user-password'].value;
  console.log('Submitting login:', email, password); // Add this line

  try {
    const response = await axios.post("http://localhost:3000/api/auth/user/login", {
      email,
      password
    }, { withCredentials: true });
    console.log('Response data:', response.data); // Add this line
    navigate("/home");
  } catch (error) {
    console.error('Login error:', error); // Add this line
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
