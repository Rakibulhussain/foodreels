import React from 'react';
import '../styles/foodPartnerRegister.css';

import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';


export default function FoodPatnerRegister() {
 

   const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();

  // Corrected: use matching input IDs
  const fullName = e.target['fp-fullname'].value;
  const email = e.target['fp-email'].value;
  const password = e.target['fp-password'].value;

  axios.post('http://localhost:3000/api/auth/foodPatner/register', {
    fullName,
    email,
    password,
  }, { withCredentials: true })
    .then(response => {
      console.log(response.data);
      navigate('/createFood');
    })
    .catch(error => {
      console.error(error);
    });
};


  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>   
              <Link className="link" to="/user/login"> Sign In As a User</Link>

      </h2>

      <h2>Food Partner Registration</h2>    

      <label htmlFor="fp-fullname">Full Name</label>
      <input id="fp-fullname" type="text" autoComplete="name" required />
      <label htmlFor="fp-email">Email</label>
      <input id="fp-email" type="email" autoComplete="email" required />
      <label htmlFor="fp-password">Password</label>
      <input id="fp-password" type="password" autoComplete="new-password" required />
      <button type="submit">Register</button>
      <Link className="link" to="/foodPatner/login">Already a partner? Sign In</Link>
    </form>
  );
}
