import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function User() {
  const [user, setUser] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001')
      .then(result => setUser(result.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3001/deleteUser/${id}`)
      .then(() => {
        setUser(user.filter(u => u._id !== id));
      })
      .catch(err => console.log(err));
  };

  const filteredUsers = user.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '40px' }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-white">🌌 User Management</h2>
          <Link to="/create" className="btn btn-success fw-bold shadow">➕ Add User</Link>
        </div>

        <input
          type="text"
          className="form-control bg-dark text-white border-secondary mb-4"
          placeholder="🔍 Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {filteredUsers.length === 0 ? (
          <p className="text-muted text-center">No users found.</p>
        ) : (
          <div className="row g-4">
            {filteredUsers.map((user) => (
              <div key={user._id} className="col-md-6 col-lg-4">
                <div className="card text-bg-dark border-secondary shadow h-100">
                  <div className="card-body">
                    <h5 className="card-title text-info">{user.name}</h5>
                    <p className="card-text mb-1"><strong>Email:</strong> {user.email}</p>
                    <p className="card-text"><strong>Age:</strong> {user.age}</p>
                    <div className="d-flex justify-content-end gap-2 mt-3">
                      <Link to={`/update/${user._id}`} className="btn btn-outline-info btn-sm">✏️ Edit</Link>
                      <button onClick={() => handleDelete(user._id)} className="btn btn-outline-danger btn-sm">🗑️ Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default User;
