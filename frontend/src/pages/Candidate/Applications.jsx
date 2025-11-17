import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function CandidateApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/applications/me');
        setApplications(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleWithdraw(id) {
    if (!confirm('Withdraw application?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/applications/${id}`);
      setApplications(prev => prev.filter(a => a._id !== id));
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to withdraw');
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) return <div className="container section"><div className="card">Loading...</div></div>;

  return (
    <div className="container section">
      <h2>Your applications</h2>
      {applications.length === 0 && <div className="card">No applications yet. <Link to="/jobs">Browse jobs</Link></div>}
      <div style={{display:'grid',gap:12,marginTop:12}}>
        {applications.map(app => {
          const job = app.job || {};
          return (
            <div key={app._id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div style={{flex:1}}>
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="company-logo" style={{width:48,height:48}}>{(job.company?.name || 'JB').slice(0,2)}</div>
                  <div>
                    <div style={{fontWeight:700}}>{job.title}</div>
                    <div className="muted">{job.company?.name} • {job.location}</div>
                  </div>
                </div>
                <div style={{marginTop:8}} className="muted">Applied: {new Date(app.appliedAt || app.createdAt || Date.now()).toLocaleDateString()}</div>
                <div style={{marginTop:6}}>Status: <strong style={{textTransform:'capitalize'}}>{app.status}</strong></div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:8,marginLeft:12}}>
                <Link to={`/jobs/${job._id}`} className="btn btn-outline">View job</Link>
                <button className="btn btn-outline" onClick={() => handleWithdraw(app._id)} disabled={deletingId === app._id}>{deletingId === app._id ? 'Withdrawing...' : 'Withdraw'}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
