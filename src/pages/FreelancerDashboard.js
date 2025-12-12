import React, { useEffect, useState } from "react";
import { storage } from "../utils/storage";

const FreelancerDashboard = ({ user }) => {
  const [projects, setProjects] = useState(storage.get("skillx_projects", []));
  const [applications, setApplications] = useState(storage.get("skillx_applications", []));

  useEffect(()=> {
    setProjects(storage.get("skillx_projects", []));
    setApplications(storage.get("skillx_applications", []));
  }, []);

  function apply(project) {
    const all = storage.get("skillx_applications", []);
    const app = { id: Date.now().toString(), projectId: project.id, by: user.name, title: `${user.name} applied to ${project.title}`, createdAt: new Date().toISOString() };
    all.unshift(app);
    storage.set("skillx_applications", all);
    setApplications(all);
    alert("Applied (demo). Company will see this application in their dashboard.");
  }

  function viewApplicationDetails(app) {
    alert(`Application details:\n\n${app.title}\nBy: ${app.by}\nAt: ${new Date(app.createdAt).toLocaleString()}`);
  }

  return (
    <section className="panel neu-surface">
      <h3>Freelancer Tools</h3>

      <div className="panel-row">
        <div>
          <h4>Available Projects</h4>
          {projects.length === 0 ? <p className="muted">No projects yet</p> : (
            <div className="project-list">
              {projects.map(p => (
                <div key={p.id} className="project-item neu-element">
                  <div>
                    <strong>{p.title}</strong><br/>
                    <small>{p.requiredSkills.join(", ")}</small>
                  </div>
                  <div>
                    <button className="btn small neu-element" onClick={()=>apply(p)}>Apply</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4>Your Applications</h4>
          {applications.filter(a=>a.by === user.name).length === 0 ? <p className="muted">No applications yet</p> : (
            <ul>
              {applications.filter(a=>a.by === user.name).map(a => (
                <li key={a.id}>
                  <strong>{a.title}</strong>
                  <div><button className="btn small neu-element" onClick={()=>viewApplicationDetails(a)}>Details</button></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default FreelancerDashboard;
