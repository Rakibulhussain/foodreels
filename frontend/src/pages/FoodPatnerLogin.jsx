import React from 'react';
import '../styles/FoodPatnerLogin';
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';


export default function FoodPatnerLogin() {

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target['fp-email'].value;
    const password = e.target['fp-password'].value;

    try {
      const response = await axios.post('http://localhost:3000/api/auth/foodPatner/login', {
        email,
        password,
      }, { withCredentials: true });
      console.log(response.data);
      navigate('/createFood');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
       <h2>   
              <Link className="link" to="/"> Sign In As a User</Link>

      </h2>
      
      <h2>Food Partner Login</h2>
      <label htmlFor="fp-email">Email</label>
      <input id="fp-email" type="email" autoComplete="email" required />
      <label htmlFor="fp-password">Password</label>
      <input id="fp-password" type="password" autoComplete="current-password" required />
      <button type="submit">Login</button>
      <Link className="link" to="/foodPatner/register">Don't have an account? Register</Link>
    </form>

    
  );
}
