import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios';

function UpdateUser() {
  const { id } = useParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3001/getUser/' + id)
      .then(result => {
        console.log(result)
        setName(result.data.name)
        setEmail(result.data.email)
        setAge(result.data.age)
      })
      .catch(err => console.log(err));
  }, []);

  const Update = (e) => {
    e.preventDefault();
    axios.put("http://localhost:3001/updateUser/" + id, { name, email, age })
      .then(result => {
        console.log(result);
        navigate('/');
      })
      .catch(err => console.log(err));
  }

  return (
    <div className='d-flex vh-100 justify-content-center align-items-center bg-light'>
      <div className='card p-4 shadow' style={{ width: '100%', maxWidth: '500px', borderRadius: '15px' }}>
        <form onSubmit={Update}>
          <h2 className='text-center mb-4 text-primary'>Update User</h2>

          <div className='mb-3'>
            <label htmlFor='name' className='form-label fw-bold'>Full Name</label>
            <input
              type='text'
              id='name'
              placeholder='e.g. John Doe'
              className='form-control rounded-3'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className='mb-3'>
            <label htmlFor='email' className='form-label fw-bold'>Email Address</label>
            <input
              type='email'
              id='email'
              placeholder='e.g. john@example.com'
              className='form-control rounded-3'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className='mb-4'>
            <label htmlFor='age' className='form-label fw-bold'>Age</label>
            <input
              type='number'
              id='age'
              placeholder='e.g. 25'
              className='form-control rounded-3'
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <button type='submit' className='btn btn-primary w-100 fw-bold rounded-3'>
            Update
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
