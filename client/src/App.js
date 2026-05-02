import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [taskTitle, setTaskTitle] = useState('');

  // 1. Auth Headers Helper
  const config = { headers: { Authorization: `Bearer ${token}` } };

  // 2. Login Logic
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email: formData.email, password: formData.password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
    } catch (err) { alert('Login Failed'); }
  };

  // 3. Fetch Tasks
  useEffect(() => {
    if (token) {
      axios.get(`${API_URL}/tasks`, config)
        .then(res => setTasks(res.data.data))
        .catch(err => console.log(err));
    }
  }, [token]);

  // 4. Create Task
  const addTask = async () => {
    const res = await axios.post(`${API_URL}/tasks`, { title: taskTitle }, config);
    setTasks([...tasks, res.data.data]);
    setTaskTitle('');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Primetrade Task Manager</h1>
      {!token ? (
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit">Login</button>
        </form>
      ) : (
        <div>
          <button onClick={() => { localStorage.removeItem('token'); setToken(null); }}>Logout</button>
          <h3>Add New Task</h3>
          <input value={taskTitle} onChange={e => setTaskTitle(e.target.value)} placeholder="Task title..." />
          <button onClick={addTask}>Add</button>
          <h3>Your Tasks</h3>
          <ul>{tasks.map(t => <li key={t._id}>{t.title} - {t.status}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
export default App;