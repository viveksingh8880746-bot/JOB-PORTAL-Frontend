import React, { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import api from "./api";

const demoJobs = [
  { _id: "demo1", title: "React Developer Intern", company: "TechNova", location: "Lucknow", salary: "₹12k–20k/month", jobType: "Internship", skills: ["React", "JavaScript", "CSS"], experience: "Fresher", description: "Build responsive interfaces and work with a modern React codebase." },
  { _id: "demo2", title: "MERN Stack Developer", company: "CodeCraft", location: "Remote", salary: "₹4–7 LPA", jobType: "Remote", skills: ["MongoDB", "Express", "React", "Node"], experience: "0–1 year", description: "Develop APIs and full-stack features for production web applications." },
  { _id: "demo3", title: "Frontend Developer", company: "PixelWorks", location: "Noida", salary: "₹3–5 LPA", jobType: "Full Time", skills: ["React", "HTML", "CSS"], experience: "0–2 years", description: "Create polished user experiences and reusable UI components." }
];

function Navbar({ user, logout }) {
  return <nav className="nav"><Link className="brand" to="/">Hire<span>Flow</span></Link><div className="navlinks">
    <Link to="/jobs">Find Jobs</Link>
    {user?.role === "recruiter" && <Link to="/recruiter">Recruiter</Link>}
    {user ? <><Link to="/dashboard">Dashboard</Link><button className="ghost" onClick={logout}>Logout</button></> : <><Link to="/login">Login</Link><Link className="btn small" to="/register">Get Started</Link></>}
  </div></nav>;
}

function Home() {
  const navigate = useNavigate();
  return <main>
    <section className="hero"><div className="hero-copy"><div className="eyebrow">CAREERS, SIMPLIFIED</div><h1>Find work that<br/><em>fits your future.</em></h1><p>Discover opportunities from ambitious companies and take the next step in your career.</p>
      <div className="hero-search"><input placeholder="Job title, skills or company" onKeyDown={e=>e.key==="Enter"&&navigate(`/jobs?search=${encodeURIComponent(e.target.value)}`)}/><button className="btn" onClick={()=>navigate("/jobs")}>Search Jobs</button></div>
      <div className="stats"><div><b>10K+</b><span>Open roles</span></div><div><b>2.5K</b><span>Companies</span></div><div><b>98%</b><span>Success stories</span></div></div>
    </div><div className="hero-card"><div className="card-top">TRENDING THIS WEEK <span>↗</span></div><div className="mini-job"><div className="logo purple">N</div><div><b>Node.js Developer</b><small>Nova Labs · Remote</small></div><strong>₹8 LPA</strong></div><div className="mini-job"><div className="logo orange">P</div><div><b>Product Designer</b><small>PixelWorks · Noida</small></div><strong>₹7 LPA</strong></div><div className="mini-job"><div className="logo green">C</div><div><b>React Intern</b><small>CodeCraft · Lucknow</small></div><strong>₹20k</strong></div></div></section>
    <section className="section"><div className="section-head"><div><div className="eyebrow">EXPLORE</div><h2>Popular roles</h2></div><Link to="/jobs">View all →</Link></div><div className="role-grid">{["Frontend Developer","MERN Stack Developer","UI/UX Designer","Data Analyst"].map((x,i)=><Link className="role" key={x} to={`/jobs?search=${encodeURIComponent(x)}`}><span>0{i+1}</span><b>{x}</b><span>→</span></Link>)}</div></section>
  </main>;
}

function Jobs() {
  const [jobs,setJobs]=useState(demoJobs), [search,setSearch]=useState(""), [type,setType]=useState("");
  const load=async()=>{try{const r=await api.get("/jobs",{params:{search,type}});setJobs(r.data.length?r.data:demoJobs)}catch{setJobs(demoJobs)}};
  useEffect(()=>{load()},[]);
  return <main className="page"><div className="page-title"><div className="eyebrow">OPPORTUNITIES</div><h1>Find your next job.</h1><p>Search roles that match your skills and goals.</p></div>
    <div className="filters"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search jobs, skills, companies"/><select value={type} onChange={e=>setType(e.target.value)}><option value="">All types</option><option>Full Time</option><option>Part Time</option><option>Internship</option><option>Remote</option><option>Hybrid</option></select><button className="btn" onClick={load}>Search</button></div>
    <div className="job-list">{jobs.map(j=><Link className="job-card" to={`/jobs/${j._id}`} key={j._id}><div className="logo big">{j.company[0]}</div><div className="job-main"><div className="job-meta"><span>{j.jobType}</span><span>•</span><span>{j.location}</span></div><h3>{j.title}</h3><p>{j.company} · {j.experience}</p><div className="tags">{(j.skills||[]).map(s=><span key={s}>{s}</span>)}</div></div><div className="salary">{j.salary}<small>View role →</small></div></Link>)}</div>
  </main>;
}

function JobDetails({user}) {
  const {id}=useParams(); const [job,setJob]=useState(demoJobs.find(x=>x._id===id)||null); const [msg,setMsg]=useState("");
  useEffect(()=>{if(!id.startsWith("demo")) api.get(`/jobs/${id}`).then(r=>setJob(r.data)).catch(()=>{});},[id]);
  if(!job)return <main className="page"><h2>Job not found</h2></main>;
  const apply=async()=>{if(!user)return setMsg("Please login as a job seeker first.");try{await api.post(`/applications/${job._id}`,{coverLetter:"I am interested in this opportunity."});setMsg("Application submitted successfully.");}catch(e){setMsg(e.response?.data?.message||"Could not apply.");}};
  return <main className="page detail"><Link to="/jobs" className="back">← Back to jobs</Link><div className="detail-grid"><section><div className="logo big">{job.company[0]}</div><div className="eyebrow">{job.jobType} · {job.location}</div><h1>{job.title}</h1><h3>{job.company}</h3><div className="detail-tags">{(job.skills||[]).map(s=><span key={s}>{s}</span>)}</div><h2>About the role</h2><p className="long">{job.description}</p><h2>What you'll work with</h2><ul>{(job.skills||[]).map(s=><li key={s}>Hands-on work with {s} in a collaborative product team.</li>)}</ul></section><aside className="apply-card"><h3>Ready to apply?</h3><p>Take the next step and send your application.</p><div className="apply-row"><span>Salary</span><b>{job.salary}</b></div><div className="apply-row"><span>Experience</span><b>{job.experience}</b></div><button className="btn full" onClick={apply}>Apply for this job</button>{msg&&<div className="notice">{msg}</div>}</aside></div></main>;
}

function Auth({mode,onAuth}) {
  const [form,setForm]=useState({name:"",email:"",password:"",role:"jobseeker"}); const [error,setError]=useState(""); const nav=useNavigate();
  const submit=async e=>{e.preventDefault();try{const r=await api.post(`/auth/${mode}`,form);localStorage.setItem("token",r.data.token);onAuth(r.data.user);nav("/dashboard")}catch(e){setError(e.response?.data?.message||"Something went wrong")}};
  return <main className="auth"><form className="auth-card" onSubmit={submit}><div className="brand center">Hire<span>Flow</span></div><h1>{mode==="login"?"Welcome back":"Create your account"}</h1><p>{mode==="login"?"Sign in to continue your job search.":"Join thousands of job seekers and recruiters."}</p>{mode==="register"&&<input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}<input type="email" placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{mode==="register"&&<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option value="jobseeker">I'm looking for a job</option><option value="recruiter">I'm hiring</option></select>}<button className="btn full">{mode==="login"?"Login":"Create account"}</button>{error&&<div className="error">{error}</div>}<p className="switch">{mode==="login"?"New here? ":"Already have an account? "}<Link to={mode==="login"?"/register":"/login"}>{mode==="login"?"Create an account":"Login"}</Link></p></form></main>;
}

function Dashboard({user}) {
  const [apps,setApps]=useState([]);
  useEffect(()=>{if(user?.role==="jobseeker")api.get("/applications/my").then(r=>setApps(r.data)).catch(()=>{})},[user]);
  return <main className="page"><div className="dashboard-head"><div><div className="eyebrow">DASHBOARD</div><h1>Hi, {user?.name?.split(" ")[0]}.</h1><p>Here's what's happening with your job search.</p></div><div className="avatar">{user?.name?.[0]}</div></div>
    {user?.role==="recruiter"?<RecruiterDashboard/>:<><div className="dash-grid"><div className="metric"><span>Applications</span><b>{apps.length}</b><small>All time</small></div><div className="metric"><span>Shortlisted</span><b>{apps.filter(a=>a.status==="Shortlisted").length}</b><small>Keep going</small></div><div className="metric"><span>Selected</span><b>{apps.filter(a=>a.status==="Selected").length}</b><small>Congratulations</small></div></div><section className="panel"><div className="section-head"><h2>My applications</h2><Link to="/jobs">Find more jobs →</Link></div>{apps.length?<div className="application-list">{apps.map(a=><div className="application" key={a._id}><div className="logo">{a.jobId?.company?.[0]||"J"}</div><div><b>{a.jobId?.title}</b><small>{a.jobId?.company} · {a.jobId?.location}</small></div><span className={`status ${a.status.toLowerCase()}`}>{a.status}</span></div>)}</div>:<div className="empty">No applications yet. <Link to="/jobs">Browse jobs</Link></div>}</section></>}
  </main>;
}

function RecruiterDashboard(){
  const [form,setForm]=useState({title:"",company:"",description:"",location:"",salary:"",jobType:"Full Time",skills:"",experience:"Fresher"}),[msg,setMsg]=useState("");
  const submit=async e=>{e.preventDefault();try{await api.post("/jobs",{...form,skills:form.skills.split(",").map(s=>s.trim()).filter(Boolean)});setMsg("Job posted successfully.");setForm({...form,title:"",description:"",skills:""});}catch(e){setMsg(e.response?.data?.message||"Could not post job.")}};
  return <section className="panel"><div className="section-head"><div><h2>Post a new job</h2><p>Create an opportunity for candidates.</p></div></div><form className="job-form" onSubmit={submit}><div className="two"><input required placeholder="Job title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/><input required placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></div><div className="two"><input required placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/><input placeholder="Salary" value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})}/></div><div className="two"><select value={form.jobType} onChange={e=>setForm({...form,jobType:e.target.value})}>{["Full Time","Part Time","Internship","Remote","Hybrid"].map(x=><option key={x}>{x}</option>)}</select><input placeholder="Experience e.g. Fresher" value={form.experience} onChange={e=>setForm({...form,experience:e.target.value})}/></div><input placeholder="Skills separated by commas" value={form.skills} onChange={e=>setForm({...form,skills:e.target.value})}/><textarea required placeholder="Job description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/><button className="btn">Post Job</button>{msg&&<div className="notice">{msg}</div>}</form></section>;
}

export default function App(){
  const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem("user")||"null"));
  const logout=()=>{localStorage.removeItem("token");localStorage.removeItem("user");setUser(null)};
  const auth=u=>{localStorage.setItem("user",JSON.stringify(u));setUser(u)};
  return <><Navbar user={user} logout={logout}/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/jobs" element={<Jobs/>}/><Route path="/jobs/:id" element={<JobDetails user={user}/>}/>
    <Route path="/login" element={<Auth mode="login" onAuth={auth}/>}/><Route path="/register" element={<Auth mode="register" onAuth={auth}/>}/>
    <Route path="/dashboard" element={user?<Dashboard user={user}/>:<Auth mode="login" onAuth={auth}/>}/>
    <Route path="/recruiter" element={user?.role==="recruiter"?<Dashboard user={user}/>:<Auth mode="login" onAuth={auth}/>}/>
  </Routes><footer>© 2026 HireFlow · Built with MERN Stack</footer></>;
}