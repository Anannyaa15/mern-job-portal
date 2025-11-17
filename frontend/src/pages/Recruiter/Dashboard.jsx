import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/jobs/recruiter/me');
        setJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="container section">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Your jobs</h2>
        <Link to="/recruiter/post-job" className="btn btn-primary">Post job</Link>
      </div>

      <div style={{marginTop:12}}>
        {jobs.length === 0 && <div className="card">No jobs yet</div>}
        <ul style={{marginTop:12}}>
          {jobs.map(j => <li key={j._id} style={{marginBottom:8}}>{j.title} — {j.location}</li>)}
        </ul>
      </div>
    </div>
  );
}
