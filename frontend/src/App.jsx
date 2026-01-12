import { useEffect, useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = () => {
    fetch("http://localhost:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const runJob = (id) => {
    fetch(`http://localhost:5000/api/run-job/${id}`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Job executed successfully");
        fetchJobs(); // refresh jobs
      })
      .catch((err) => {
        console.error(err);
        alert("Error running job");
      });
  };

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  const th = { padding: "10px", border: "1px solid #ddd" };
  const td = { padding: "10px", border: "1px solid #ddd" };

  return (
  <div style={{ padding: "30px", fontFamily: "Arial" }}>
    <h1 style={{ marginBottom: "20px" }}>Job Scheduler Dashboard</h1>

    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr style={{ backgroundColor: "#f4f4f4" }}>
          <th style={th}>ID</th>
          <th style={th}>Task Name</th>
          <th style={th}>Priority</th>
          <th style={th}>Status</th>
          <th style={th}>Action</th>
        </tr>
      </thead>

      <tbody>
        {jobs.map((job) => (
          <tr key={job.id}>
            <td style={td}>{job.id}</td>
            <td style={td}>{job.taskName}</td>
            <td style={td}>{job.priority}</td>
            <td style={td}>{job.status}</td>
            <td style={td}>
              <button
                onClick={() => runJob(job.id)}
                disabled={job.status === "completed"}
                style={{
                  padding: "6px 12px",
                  backgroundColor:
                    job.status === "completed" ? "#aaa" : "#007bff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor:
                    job.status === "completed" ? "not-allowed" : "pointer",
                }}
              >
                Run Job
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default App;