import React from "react";

const FreelancerCard = ({ freelancer, onView }) => {
  const { name, skill, country, flag, avatar } = freelancer;
  return (
    <article className="freelancer-card neu-element">
      <div className="avatar">
        <img src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=EBF0FF&color=6B5CFF`} alt={name} className="avatar-img" />
      </div>

      <div className="freelancer-info">
        <h3 className="f-name">{name} <span className="flag">{flag || ""}</span></h3>
        <p className="f-skill">{skill}</p>
        <div className="f-meta">
          <span className="country">{country}</span>
          <span className="rating">★ 4.8</span>
        </div>
      </div>

      <div className="f-actions">
        <button className="btn small neu-element" onClick={()=>onView(freelancer)}>View</button>
        <button className="btn small-outline neu-element" onClick={()=>alert("Contact (demo) - open chat or email flow")}>Contact</button>
      </div>
    </article>
  );
};

export default FreelancerCard;
