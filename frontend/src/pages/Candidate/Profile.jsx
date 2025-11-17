import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.post('/auth/refresh'); // returns { accessToken, user }
        setProfile(res.data.user);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  if (!profile) return <div className="container section">Loading...</div>;

  return (
    <div className="container section">
      <div className="card">
        <h3>{profile.name}</h3>
        <div className="muted">{profile.email}</div>
        <div style={{marginTop:12}}>Role: {profile.role}</div>
        <div style={{marginTop:12}} className="muted">Add resume, skills and experience via profile edit (not implemented here).</div>
      </div>
    </div>
  );
}
