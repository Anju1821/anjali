import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [role, setRole] = useState("MERN Developer");
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload a PDF resume");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("role", role);

    try {
      const response = await axios.post(
        "http://localhost:5000/analyze",
        formData
      );
      setResult(response.data);
    } catch (error) {
      alert("Something went wrong");
    }
  };


  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SkillMap AI</h2>
        <p>Smart Skill Gap Analyzer</p>

        <a className="active">Dashboard</a>
        <a>Analyze Resume</a>
        <a>Reports</a>
        <a>Profile</a>
        <a>Settings</a>
      </aside>

      <main className="main-content">
        <div className="header">
          <h1>Smart Skill Gap Analyzer</h1>
          <p>Upload your resume and discover missing skills for your dream role.</p>
        </div>

        <form className="upload-card" onSubmit={handleAnalyze}>
          <label>Select Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>MERN Developer</option>
            <option>Data Analyst</option>
            <option>AI ML Engineer</option>
            <option>Cloud Engineer</option>
          </select>

          <label>Upload Resume</label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />

          <button type="submit">Analyze Resume</button>
        </form>

        {result && (
          <>
            <div className="stats">
              <div className="stat-card">
                <h3>Match Percentage</h3>
                <h1>{result.matchPercentage}%</h1>
              </div>

              <div className="stat-card">
                <h3>Matched Skills</h3>
                <h1>{result.matchedSkills.length}</h1>
              </div>

              <div className="stat-card">
                <h3>Missing Skills</h3>
                <h1>{result.missingSkills.length}</h1>
              </div>
            </div>

            <div className="result-grid">
              <div className="result-card matched">
                <h2>✅ Matched Skills</h2>
                {result.matchedSkills.map((skill, index) => (
                  <p key={index}>{skill}</p>
                ))}
              </div>

              <div className="result-card missing">
                <h2>⚠ Missing Skills</h2>
                {result.missingSkills.map((skill, index) => (
                  <p key={index}>{skill}</p>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;