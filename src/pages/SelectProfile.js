import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

const avatars = [
  '/avatar1.png',
  '/avatar2.png',
  '/avatar3.png'
];

export default function SelectProfile() {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(avatars[0]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      let { data } = await supabase.from('Users').select('*');
      setUsers(data || []);
    };
    fetchUsers();
  }, []);

  const createUser = async () => {
    if (!name) return alert('Please enter a name');
    const { data, error } = await supabase
      .from('Users')
      .insert([{ name, avatar, score: 0 }])
      .select();
    if (error) {
      console.log(error);
    } else {
      navigate(`/game/${data[0].id}`);
    }
  };

  return (
    <div>
      <h2>Create Profile</h2>
      <input 
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div>
        {avatars.map((img, i) => (
          <img 
            key={i}
            src={img} 
            alt="avatar" 
            width="80" 
            style={{
              border: avatar === img ? '3px solid blue' : 'none',
              cursor: 'pointer',
              margin: '5px'
            }}
            onClick={() => setAvatar(img)}
          />
        ))}
      </div>
      <button onClick={createUser}>Start Game</button>

      <h3>Existing Users</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            <img src={u.avatar} alt="avatar" width="40" /> {u.name} - {u.score} pts
            <button onClick={() => navigate(`/game/${u.id}`)}>Play</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
