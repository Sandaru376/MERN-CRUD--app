// CreateUser.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3001/createUser", { name, email, age })
      .then(result => {
        console.log(result);
        navigate('/');
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='d-flex vh-100 justify-content-center align-items-center bg-light'>
      <div className='card p-4 shadow' style={{ width: '100%', maxWidth: '500px', borderRadius: '15px' }}>
        <form onSubmit={Submit}>
          <h2 className='text-center mb-4 text-primary'>👤 Add New User</h2>

          <div className='mb-3'>
            <label htmlFor='name' className='form-label fw-bold'>Full Name</label>
            <input
              type='text'
              id='name'
              placeholder='e.g. John Doe'
              className='form-control rounded-3'
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>

          <div className='mb-3'>
            <label htmlFor='email' className='form-label fw-bold'>Email Address</label>
            <input
              type='email'
              id='email'
              placeholder='e.g. john@example.com'
              className='form-control rounded-3'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div className='mb-4'>
            <label htmlFor='age' className='form-label fw-bold'>Age</label>
            <input
              type='number'
              id='age'
              placeholder='e.g. 25'
              className='form-control rounded-3'
              onChange={(e) => setAge(e.target.value)}
              value={age}
            />
          </div>

          <button type='submit' className='btn btn-primary w-100 fw-bold rounded-3'>
            ➕ Submit User
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;
