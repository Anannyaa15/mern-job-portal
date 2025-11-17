import React, { useEffect, useState } from 'react';
import api from '../services/api';
import JobCard from '../components/JobCard';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data);
      } catch (err) {
        console.error(err);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="section container">
      <div className="section-head">
        <h2>Open roles</h2>
        <div className="muted">{jobs.length} positions</div>
      </div>

      {loading ? <div className="card">Loading...</div> : (
        <div className="grid-jobs">
          {jobs.length === 0 && <div className="card">No jobs posted yet.</div>}
          {jobs.map(j => <JobCard key={j._id} job={j} />)}
        </div>
      )}
    </div>
  );
}
