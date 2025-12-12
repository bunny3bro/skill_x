import React, { useEffect, useState } from "react";
import { storage } from "../utils/storage";

const CompanyDashboard = ({ user }) => {
  const [projects, setProjects] = useState(storage.get("skillx_projects", []));
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [applications, setApplications] = useState(storage.get("skillx_applications", []));

  useEffect(()=> {
    setProjects(storage.get("skillx_projects", []));
    setApplications(storage.get("skillx_applications", []));
  }, []);

  function createProject() {
    if (!title) return alert("Add title");
    const all = storage.get("skillx_projects", []);
    const p = { id: Date.now().toString(), title, requiredSkills: skills.split(",").map(s=>s.trim()).filter(Boolean), owner: user.name, createdAt: new Date().toISOString() };
    all.unshift(p);
    storage.set("skillx_projects", all);
    setProjects(all);
    setTitle(""); setSkills("");
  }

  function viewApplicants(project) {
    const apps = storage.get("skillx_applications", []).filter(a => a.title.includes(project.title) || a.projectId === project.id);
    if (apps.length === 0) return alert("No applicants yet (demo).");
    const text = apps.map(a => `${a.by} — ${a.title}`).join("\n\n");
    alert(`Applicants:\n\n${text}`);
  }

  return (
    <section className="panel neu-surface">
      <h3>Company Tools</h3>

      <div className="panel-row">
        <div>
          <input placeholder="Project title" value={title} onChange={e=>setTitle(e.target.value)} />
          <input placeholder="Required skills (comma separated)" value={skills} onChange={e=>setSkills(e.target.value)} />
          <button className="btn primary neu-element" onClick={createProject}>Create Project</button>
        </div>

        <div>
          <h4>Your Projects</h4>
          {projects.filter(p=>p.owner === user.name).length === 0 ? <p className="muted">No projects yet</p> : (
            <ul>
              {projects.filter(p=>p.owner === user.name).map(p=>(
                <li key={p.id}>
                  <strong>{p.title}</strong> • {p.requiredSkills.join(", ")}
                  <div><button className="btn small neu-element" onClick={()=>viewApplicants(p)}>View applicants (demo)</button></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div style={{marginTop:20}}>
        <h4>Recent Applications (all)</h4>
        {applications.length === 0 ? <p className="muted">No applications yet</p> : (
          <ul>
            {applications.map(a => <li key={a.id}>{a.title} • by {a.by}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
};

export default CompanyDashboard;
