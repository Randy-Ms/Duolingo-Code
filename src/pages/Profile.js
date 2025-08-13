import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useParams, useNavigate } from 'react-router-dom';

export default function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      let { data } = await supabase.from('Users').select('*').eq('id', id).single();
      setUser(data);
    };
    fetchUser();
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <img src={user.avatar} alt="avatar" width="100" />
      <h2>{user.name}</h2>
      <p>Score: {user.score}</p>
      <button onClick={() => navigate(`/game/${id}`)}>Play Again</button>
    </div>
  );
}
