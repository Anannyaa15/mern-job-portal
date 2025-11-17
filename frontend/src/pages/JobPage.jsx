import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import ApplyModal from '../components/ApplyModal';

export default function JobPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [openApply, setOpenApply] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  if (!job) return <div className="container section">Loading...</div>;

  return (
    <div className="container section">
      <div className="card job-detail">
        <div className="job-top">
          <div className="company-logo">{(job.company?.name || 'JB').slice(0,2)}</div>
          <div>
            <h2>{job.title}</h2>
            <div className="muted">{job.company?.name} • {job.location}</div>
          </div>
        </div>

        <div style={{marginTop:16}}>
          <h4>About the role</h4>
          <p className="muted">{job.description}</p>
        </div>

        <div style={{marginTop:16,display:'flex',gap:8}}>
          <button className="btn btn-primary" onClick={() => setOpenApply(true)}>Apply now</button>
          <button className="btn btn-outline">Save</button>
        </div>
      </div>

      {openApply && <ApplyModal jobId={id} onClose={() => setOpenApply(false)} onApplied={() => { /* optional update */ }} />}
    </div>
  );
}
