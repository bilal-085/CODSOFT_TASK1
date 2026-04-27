import { useState, useEffect, createContext, useContext } from "react";
import {
  Search, MapPin, Briefcase, User, LogOut, Plus, Trash2, Eye,
  Upload, X, Menu, FileText, ChevronDown, Building, Clock,
  DollarSign, ArrowRight, Home, CheckCircle, Check, Filter, Bell
} from "lucide-react";

// ─── CONTEXT ────────────────────────────────────────────────
const Ctx = createContext();
const useApp = () => useContext(Ctx);

// ─── CONSTANTS ───────────────────────────────────────────────
const CATEGORIES = ["Technology","Healthcare","Finance","Marketing","Design","Sales","Education","Engineering"];
const JOB_TYPES  = ["Full-time","Part-time","Remote","Contract","Internship"];

const C = {
  primary:"#1a56db", primaryDark:"#1242a8", primaryLight:"#eff6ff",
  green:"#059669",   greenLight:"#ecfdf5",
  bg:"#f1f5f9",      card:"#ffffff",
  text:"#0f172a",    textSec:"#64748b", border:"#e2e8f0",
  gradient:"linear-gradient(135deg,#1244c9 0%,#1a56db 50%,#1e65f5 100%)",
  orange:"#f59e0b",
};

// ─── SEED DATA ────────────────────────────────────────────────
const SEED_JOBS = [
  {id:"j1",title:"Senior React Developer",company:"TechCorp Inc",location:"San Francisco, CA",type:"Full-time",category:"Technology",salary:"$120k–$150k/yr",description:"Join our team as a Senior React Developer.\n\nResponsibilities:\n• Build and maintain complex React applications\n• Collaborate with designers and backend engineers\n• Write clean, testable code\n• Mentor junior developers",requirements:["5+ years React","TypeScript","Redux or Zustand","Strong CSS skills"],posted:"2026-04-10",employerId:"e1",featured:true,logo:"TC",applicants:23},
  {id:"j2",title:"Product Designer",company:"DesignHub",location:"New York, NY",type:"Full-time",category:"Design",salary:"$90k–$110k/yr",description:"We're looking for a talented Product Designer to join our growing team creating beautiful, user-centred experiences.",requirements:["3+ years product design","Figma expertise","User research","Portfolio required"],posted:"2026-04-12",employerId:"e2",featured:true,logo:"DH",applicants:15},
  {id:"j3",title:"Marketing Manager",company:"GrowthLabs",location:"Austin, TX",type:"Full-time",category:"Marketing",salary:"$80k–$100k/yr",description:"Lead our marketing efforts and drive growth for our SaaS platform with a data-first mindset.",requirements:["5+ years marketing","SaaS background","Data-driven mindset","Team leadership"],posted:"2026-04-14",employerId:"e1",featured:false,logo:"GL",applicants:31},
  {id:"j4",title:"Data Scientist",company:"AI Dynamics",location:"Remote",type:"Remote",category:"Technology",salary:"$130k–$160k/yr",description:"Work on cutting-edge ML models powering our AI products. You'll have the freedom to explore and innovate.",requirements:["PhD or MS in related field","Python, TensorFlow/PyTorch","3+ years industry","Publication record a plus"],posted:"2026-04-15",employerId:"e2",featured:true,logo:"AD",applicants:9},
  {id:"j5",title:"Financial Analyst",company:"CapitalOne",location:"Chicago, IL",type:"Full-time",category:"Finance",salary:"$75k–$95k/yr",description:"Analyse financial data and provide strategic insights to drive business decisions across the organisation.",requirements:["Finance or Accounting degree","Excel & PowerPoint mastery","CFA preferred","2+ years experience"],posted:"2026-04-08",employerId:"e1",featured:false,logo:"CO",applicants:44},
  {id:"j6",title:"DevOps Engineer",company:"CloudSystems",location:"Seattle, WA",type:"Full-time",category:"Engineering",salary:"$115k–$140k/yr",description:"Build and maintain our cloud infrastructure on AWS and GCP. Drive reliability, scalability and developer experience.",requirements:["Kubernetes & Docker","CI/CD pipelines","Infrastructure as Code","Linux administration"],posted:"2026-04-13",employerId:"e2",featured:false,logo:"CS",applicants:18},
  {id:"j7",title:"Sales Representative",company:"SalesPro",location:"Miami, FL",type:"Full-time",category:"Sales",salary:"$60k–$80k + commission",description:"Join our energetic sales team and help grow our enterprise customer base across North America.",requirements:["2+ years B2B sales","CRM experience","Strong communication","Results-oriented"],posted:"2026-04-11",employerId:"e1",featured:false,logo:"SP",applicants:56},
  {id:"j8",title:"UX Researcher",company:"UserFirst",location:"Remote",type:"Remote",category:"Design",salary:"$85k–$105k/yr",description:"Conduct user research that directly informs our product roadmap and design decisions.",requirements:["Mixed methods research","Usability testing","2+ years experience","Portfolio required"],posted:"2026-04-16",employerId:"e2",featured:false,logo:"UF",applicants:12},
];

const SEED_USERS = [
  {id:"e1",email:"employer@demo.com",password:"demo123",name:"John Smith",role:"employer",company:"TechCorp Inc",location:"San Francisco, CA"},
  {id:"c1",email:"candidate@demo.com",password:"demo123",name:"Jane Doe",role:"candidate",title:"Senior Developer",location:"New York, NY"},
];

// ─── STYLE HELPERS ────────────────────────────────────────────
const btn = (variant="primary", size="md") => ({
  display:"inline-flex", alignItems:"center", gap:6, cursor:"pointer",
  border:"none", borderRadius:8, fontWeight:600, fontFamily:"inherit", transition:"all 0.18s",
  padding: size==="sm"?"7px 13px":size==="lg"?"13px 26px":"10px 18px",
  fontSize: size==="sm"?13:size==="lg"?15:14,
  background:
    variant==="primary"?C.primary:
    variant==="green"?C.green:
    variant==="danger"?"#ef4444":
    variant==="outline"?"transparent":"transparent",
  color:
    variant==="primary"||variant==="green"||variant==="danger"?"#fff":
    variant==="outline"?C.primary:C.textSec,
  border: variant==="outline"?`2px solid ${C.primary}`:"none",
});
const inp = {width:"100%",padding:"10px 13px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:14,color:C.text,background:"#fff",outline:"none",boxSizing:"border-box",fontFamily:"inherit"};
const card = {background:C.card,borderRadius:12,border:`1px solid ${C.border}`,padding:"20px"};
const badge = (col="blue") => ({
  display:"inline-flex",alignItems:"center",padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:700,
  background:col==="blue"?"#dbeafe":col==="green"?"#d1fae5":col==="purple"?"#ede9fe":col==="orange"?"#ffedd5":"#f1f5f9",
  color:col==="blue"?"#1e40af":col==="green"?"#065f46":col==="purple"?"#5b21b6":col==="orange"?"#9a3412":"#374151",
});

// ─── UTILITY COMPONENTS ───────────────────────────────────────
function Avatar({name="?",size=36,color=C.primary}){
  return <div style={{width:size,height:size,borderRadius:"50%",background:color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:size*0.38,flexShrink:0}}>{(name||"?").slice(0,2).toUpperCase()}</div>;
}

const LOGO_COLORS = {TC:"#1a56db",DH:"#7c3aed",GL:"#059669",AD:"#dc2626",CO:"#d97706",CS:"#0891b2",SP:"#db2777",UF:"#6366f1"};

function JobCard({job, onView, onApply}){
  const {user, applications} = useApp();
  const applied = applications.some(a=>a.jobId===job.id && a.candidateId===user?.id);
  const [hov, setHov] = useState(false);
  return (
    <div style={{...card, cursor:"pointer", transition:"all 0.2s", position:"relative", overflow:"hidden",
      boxShadow:hov?"0 8px 28px rgba(26,86,219,0.13)":"none", transform:hov?"translateY(-2px)":"none"}}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      {job.featured&&<div style={{position:"absolute",top:0,right:0,background:C.green,color:"#fff",fontSize:10,fontWeight:800,padding:"3px 10px",borderBottomLeftRadius:8}}>FEATURED</div>}
      <div style={{display:"flex",gap:13,alignItems:"flex-start"}}>
        <div style={{width:48,height:48,borderRadius:10,background:LOGO_COLORS[job.logo]||C.primary,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:14,flexShrink:0}}>{job.logo}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:16,fontWeight:700,color:C.text,marginBottom:2}}>{job.title}</div>
          <div style={{fontSize:13,color:C.textSec,marginBottom:9}}>{job.company}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
            <span style={{display:"flex",alignItems:"center",gap:3,fontSize:12,color:C.textSec}}><MapPin size={11}/>{job.location}</span>
            <span style={{display:"flex",alignItems:"center",gap:3,fontSize:12,color:C.textSec}}><DollarSign size={11}/>{job.salary}</span>
            <span style={badge(job.type==="Remote"?"green":"blue")}>{job.type}</span>
            <span style={badge("purple")}>{job.category}</span>
          </div>
        </div>
      </div>
      <div style={{marginTop:13,paddingTop:13,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
        <span style={{fontSize:12,color:C.textSec,display:"flex",alignItems:"center",gap:4}}><Clock size={11}/>{new Date(job.posted).toLocaleDateString()}</span>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>onView?.(job)} style={btn("outline","sm")}>View Details</button>
          {user?.role==="candidate"&&(
            <button onClick={()=>applied?null:onApply?.(job)} style={{...btn(applied?"ghost":"green","sm"),opacity:applied?0.65:1}}>
              {applied?<><Check size={12}/>Applied</>:<>Apply Now</>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────
function Navbar(){
  const {navigate, user, logout} = useApp();
  const [mob, setMob] = useState(false);
  const [drop, setDrop] = useState(false);
  return (
    <nav style={{background:"#fff",borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:100}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 20px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div onClick={()=>navigate("home")} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:C.gradient,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Search size={17} color="#fff"/>
          </div>
          <div>
            <div style={{fontWeight:800,fontSize:16,color:C.text,lineHeight:1.1}}>Job Board</div>
            <div style={{fontSize:10,color:C.textSec}}>Find your dream job</div>
          </div>
        </div>

        {/* Desktop */}
        <div style={{display:"flex",alignItems:"center",gap:6}} id="desk-nav">
          {[["home","Home"],["jobs","Browse Jobs"]].map(([p,l])=>(
            <button key={p} onClick={()=>navigate(p)} style={{...btn("ghost","sm")}}>{l}</button>
          ))}
          {!user?(
            <>
              <button onClick={()=>navigate("login")} style={btn("ghost","sm")}>Log In</button>
              <button onClick={()=>navigate("register")} style={btn("green","sm")}>Post A Job</button>
            </>
          ):(
            <div style={{position:"relative"}}>
              <button onClick={()=>setDrop(d=>!d)} style={{...btn("ghost","sm"),display:"flex",alignItems:"center",gap:8}}>
                <Avatar name={user.name} size={28}/><span style={{maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</span><ChevronDown size={13}/>
              </button>
              {drop&&(
                <div style={{position:"absolute",right:0,top:"calc(100% + 6px)",background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:8,minWidth:180,boxShadow:"0 10px 30px rgba(0,0,0,0.1)",zIndex:300}}>
                  <button onClick={()=>{navigate(user.role==="employer"?"employer":"candidate");setDrop(false);}} style={{...btn("ghost","sm"),width:"100%",justifyContent:"flex-start"}}><User size={13}/>Dashboard</button>
                  <hr style={{margin:"6px 0",border:"none",borderTop:`1px solid ${C.border}`}}/>
                  <button onClick={()=>{logout();setDrop(false);}} style={{...btn("ghost","sm"),width:"100%",justifyContent:"flex-start",color:"#ef4444"}}><LogOut size={13}/>Log Out</button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button onClick={()=>setMob(m=>!m)} style={{...btn("ghost","sm"),display:"none"}} id="mob-btn"><Menu size={20}/></button>
      </div>

      {mob&&(
        <div style={{background:"#fff",borderTop:`1px solid ${C.border}`,padding:16}}>
          {[["home","Home"],["jobs","Browse Jobs"]].map(([p,l])=>(
            <button key={p} onClick={()=>{navigate(p);setMob(false);}} style={{...btn("ghost"),width:"100%",justifyContent:"flex-start",marginBottom:4}}>{l}</button>
          ))}
          {!user?(
            <>
              <button onClick={()=>{navigate("login");setMob(false);}} style={{...btn("outline"),width:"100%",marginBottom:8}}>Log In</button>
              <button onClick={()=>{navigate("register");setMob(false);}} style={{...btn("green"),width:"100%"}}>Post A Job</button>
            </>
          ):(
            <>
              <button onClick={()=>{navigate(user.role==="employer"?"employer":"candidate");setMob(false);}} style={{...btn("ghost"),width:"100%",justifyContent:"flex-start",marginBottom:4}}><User size={13}/>Dashboard</button>
              <button onClick={()=>{logout();setMob(false);}} style={{...btn("ghost"),width:"100%",justifyContent:"flex-start",color:"#ef4444"}}><LogOut size={13}/>Log Out</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────
function HomePage(){
  const {navigate, jobs} = useApp();
  const [search, setSearch]   = useState("");
  const [loc,    setLoc]      = useState("");
  const [cat,    setCat]      = useState("");

  const featured = jobs.filter(j=>j.featured).slice(0,3);

  const go = () => navigate("jobs",{search,location:loc,category:cat});

  const categoryMeta = [
    {name:"Technology",icon:"💻"},{name:"Design",icon:"🎨"},{name:"Marketing",icon:"📊"},
    {name:"Finance",icon:"💰"},{name:"Engineering",icon:"⚙️"},{name:"Sales",icon:"🤝"},
    {name:"Healthcare",icon:"🏥"},{name:"Education",icon:"📚"},
  ];

  return (
    <div>
      {/* HERO */}
      <div style={{background:C.gradient,padding:"76px 20px 96px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
        <div style={{position:"absolute",bottom:-90,left:-40,width:260,height:260,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
        <div style={{maxWidth:720,margin:"0 auto",textAlign:"center",position:"relative"}}>
          <div style={{display:"inline-flex",background:"rgba(255,255,255,0.15)",borderRadius:24,padding:"5px 16px",marginBottom:20,color:"#fff",fontSize:13,fontWeight:600}}>
            🚀 4,536+ Jobs Listed Across All Industries
          </div>
          <h1 style={{color:"#fff",fontSize:"clamp(30px,5.5vw,54px)",fontWeight:800,margin:"0 0 16px",lineHeight:1.15}}>
            Find Your <span style={{color:"#86efac"}}>Dream Job</span> Today
          </h1>
          <p style={{color:"rgba(255,255,255,0.82)",fontSize:16,marginBottom:40,lineHeight:1.6}}>
            Connect with thousands of employers and discover the perfect role that matches your skills and ambitions.
          </p>
          {/* Search */}
          <div style={{background:"#fff",borderRadius:14,padding:"10px 10px 10px 0",display:"flex",flexWrap:"wrap",gap:0,boxShadow:"0 20px 60px rgba(0,0,0,0.18)"}}>
            <div style={{flex:2,minWidth:140,display:"flex",alignItems:"center",gap:8,padding:"6px 14px",borderRight:`1px solid ${C.border}`}}>
              <Search size={15} color={C.textSec}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Job title or keyword…" style={{border:"none",outline:"none",fontSize:14,width:"100%",color:C.text,backgroundColor:"#fff"}} onKeyDown={e=>e.key==="Enter"&&go()}/>
            </div>
            <div style={{flex:1,minWidth:120,display:"flex",alignItems:"center",gap:8,padding:"6px 14px",borderRight:`1px solid ${C.border}`}}>
              <MapPin size={15} color={C.textSec}/><input value={loc} onChange={e=>setLoc(e.target.value)} placeholder="Location…" style={{border:"none",outline:"none",fontSize:14,width:"100%",color:C.text,backgroundColor:"#fff"}}/>
            </div>
            <div style={{flex:1,minWidth:120,display:"flex",alignItems:"center",gap:8,padding:"6px 10px"}}>
              <Briefcase size={15} color={C.textSec}/>
              <select value={cat} onChange={e=>setCat(e.target.value)} style={{border:"none",outline:"none",fontSize:14,width:"100%",color:cat?C.text:C.textSec,background:"transparent"}}>
                <option value="">Category</option>
                {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={go} style={{...btn("green","md"),borderRadius:10,marginLeft:6,whiteSpace:"nowrap"}}>Find Job</button>
          </div>
          <div style={{marginTop:18,color:"rgba(255,255,255,0.7)",fontSize:13}}>
            Popular: {["Technology","Design","Marketing"].map((t,i)=>(
              <span key={t}>{i>0?" • ":""}<span onClick={()=>navigate("jobs",{category:t})} style={{color:"#fff",cursor:"pointer",fontWeight:600}}>{t}</span></span>
            ))}
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{background:"#fff",borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"22px 20px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:16,textAlign:"center"}}>
          {[["4,536+","Jobs Listed"],["2,100+","Companies"],["18K+","Job Seekers"],["95%","Success Rate"]].map(([n,l])=>(
            <div key={l}><div style={{fontSize:26,fontWeight:800,color:C.primary}}>{n}</div><div style={{fontSize:13,color:C.textSec}}>{l}</div></div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"56px 20px 20px"}}>
        <h2 style={{fontSize:26,fontWeight:800,color:C.text,marginBottom:6}}>Browse by Category</h2>
        <p style={{color:C.textSec,marginBottom:26}}>Discover opportunities in your field</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12}}>
          {categoryMeta.map(c=>{
            const count = jobs.filter(j=>j.category===c.name).length;
            return (
              <div key={c.name} onClick={()=>navigate("jobs",{category:c.name})} style={{...card,cursor:"pointer",textAlign:"center",padding:"20px 12px",transition:"all 0.18s"}}
                onMouseEnter={e=>{e.currentTarget.style.background=C.primaryLight;e.currentTarget.style.borderColor=C.primary;}}
                onMouseLeave={e=>{e.currentTarget.style.background="#fff";e.currentTarget.style.borderColor=C.border;}}>
                <div style={{fontSize:26,marginBottom:8}}>{c.icon}</div>
                <div style={{fontWeight:700,color:C.text,fontSize:13}}>{c.name}</div>
                <div style={{fontSize:12,color:C.textSec,marginTop:3}}>{count} job{count!==1?"s":""}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FEATURED JOBS */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"40px 20px 60px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <div>
            <h2 style={{fontSize:26,fontWeight:800,color:C.text,margin:0}}>Featured Jobs</h2>
            <p style={{color:C.textSec,margin:"4px 0 0"}}>Top opportunities from leading companies</p>
          </div>
          <button onClick={()=>navigate("jobs")} style={btn("outline","sm")}>View All <ArrowRight size={13}/></button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:14}}>
          {featured.map(j=><JobCard key={j.id} job={j} onView={j=>navigate("job",{id:j.id})} onApply={j=>navigate("apply",{id:j.id})}/>)}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:C.gradient,padding:"56px 20px",textAlign:"center"}}>
        <h2 style={{color:"#fff",fontSize:30,fontWeight:800,marginBottom:10}}>Are You an Employer?</h2>
        <p style={{color:"rgba(255,255,255,0.8)",marginBottom:28}}>Post your job openings and find the perfect candidates today.</p>
        <button onClick={()=>navigate("register",{role:"employer"})} style={btn("green","lg")}>Post A Job Now</button>
      </div>

      <Footer/>
    </div>
  );
}

// ─── JOBS LIST PAGE ───────────────────────────────────────────
function JobsPage({initSearch="",initLocation="",initCategory=""}){
  const {jobs, navigate} = useApp();
  const [search, setSearch]   = useState(initSearch);
  const [loc,    setLoc]      = useState(initLocation);
  const [cat,    setCat]      = useState(initCategory);
  const [type,   setType]     = useState("");
  const [sort,   setSort]     = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = jobs.filter(j=>{
    const s = search.toLowerCase();
    return (
      (!search || j.title.toLowerCase().includes(s)||j.company.toLowerCase().includes(s)||j.category.toLowerCase().includes(s)) &&
      (!loc    || j.location.toLowerCase().includes(loc.toLowerCase())) &&
      (!cat    || j.category===cat) &&
      (!type   || j.type===type)
    );
  }).sort((a,b)=>sort==="newest"?new Date(b.posted)-new Date(a.posted):b.applicants-a.applicants);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      {/* Header */}
      <div style={{background:C.gradient,padding:"36px 20px"}}>
        <div style={{maxWidth:900,margin:"0 auto",textAlign:"center"}}>
          <h1 style={{color:"#fff",fontSize:30,fontWeight:800,marginBottom:18}}>Browse All Jobs</h1>
          <div style={{background:"#fff",borderRadius:12,padding:"10px 8px",display:"flex",flexWrap:"wrap",gap:4}}>
            <div style={{flex:2,minWidth:130,display:"flex",alignItems:"center",gap:7,padding:"6px 10px",borderRight:`1px solid ${C.border}`}}>
              <Search size={14} color={C.textSec}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Job, company…" style={{border:"none",outline:"none",fontSize:13,width:"100%",backgroundColor:"#fff"}}/>
            </div>
            <div style={{flex:1,minWidth:110,display:"flex",alignItems:"center",gap:7,padding:"6px 10px",borderRight:`1px solid ${C.border}`}}>
              <MapPin size={14} color={C.textSec}/><input value={loc} onChange={e=>setLoc(e.target.value)} placeholder="Location…" style={{border:"none",outline:"none",fontSize:13,width:"100%",backgroundColor:"#fff"}}/>
            </div>
            <div style={{flex:1,minWidth:110,display:"flex",alignItems:"center",gap:7,padding:"6px 10px"}}>
              <Briefcase size={14} color={C.textSec}/>
              <select value={cat} onChange={e=>setCat(e.target.value)} style={{border:"none",outline:"none",fontSize:13,width:"100%",background:"transparent",color:cat?C.text:C.textSec}}>
                <option value="">All Categories</option>
                {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button style={{...btn("green","sm"),borderRadius:9,whiteSpace:"nowrap",fontSize:13}}>Search</button>
          </div>
        </div>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"22px 20px"}}>
        <div style={{display:"flex",gap:20,alignItems:"flex-start"}}>
          {/* Sidebar */}
          <div style={{width:210,flexShrink:0}} id="sidebar">
            <div style={{...card,marginBottom:14}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:12,color:C.text}}>Job Type</div>
              {JOB_TYPES.map(t=>(
                <label key={t} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,cursor:"pointer",fontSize:13,color:C.textSec}}>
                  <input type="radio" name="type" value={t} checked={type===t} onChange={()=>setType(type===t?"":t)} style={{accentColor:C.primary}}/>{t}
                </label>
              ))}
              {type&&<button onClick={()=>setType("")} style={{...btn("ghost","sm"),color:C.primary,padding:"2px 0",marginTop:2,fontSize:12}}>Clear ×</button>}
            </div>
            <div style={{...card}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:10,color:C.text}}>Categories</div>
              {CATEGORIES.map(c=>{
                const cnt=jobs.filter(j=>j.category===c).length;
                return (
                  <div key={c} onClick={()=>setCat(cat===c?"":c)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",cursor:"pointer",color:cat===c?C.primary:C.textSec,fontWeight:cat===c?700:400,fontSize:13}}>
                    <span>{c}</span>
                    <span style={{...badge("blue"),fontSize:10,padding:"1px 7px"}}>{cnt}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Jobs */}
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontSize:13,color:C.textSec}}><strong style={{color:C.text}}>{filtered.length}</strong> jobs found</div>
              <select value={sort} onChange={e=>setSort(e.target.value)} style={{...inp,width:"auto",padding:"6px 10px",fontSize:12}}>
                <option value="newest">Newest First</option>
                <option value="applicants">Most Applied</option>
              </select>
            </div>
            {filtered.length===0?(
              <div style={{...card,textAlign:"center",padding:"50px 20px",color:C.textSec}}>
                <Search size={36} style={{opacity:0.25,marginBottom:10,display:"block",margin:"0 auto 10px"}}/>
                <div style={{fontWeight:600,fontSize:15}}>No jobs found</div>
                <div style={{fontSize:13,marginTop:4}}>Try adjusting your filters</div>
                <button onClick={()=>{setSearch("");setLoc("");setCat("");setType("");}} style={{...btn("primary","sm"),marginTop:14}}>Clear All</button>
              </div>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {filtered.map(j=><JobCard key={j.id} job={j} onView={j=>navigate("job",{id:j.id})} onApply={j=>navigate("apply",{id:j.id})}/>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── JOB DETAIL PAGE ─────────────────────────────────────────
function JobDetailPage({id}){
  const {jobs, navigate, user, applications} = useApp();
  const job = jobs.find(j=>j.id===id);
  if(!job) return <div style={{padding:60,textAlign:"center"}}>Job not found <button onClick={()=>navigate("jobs")} style={btn("primary","sm")}>Back</button></div>;
  const applied = applications.some(a=>a.jobId===id&&a.candidateId===user?.id);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <div style={{background:C.gradient,padding:"28px 20px"}}>
        <div style={{maxWidth:940,margin:"0 auto"}}>
          <button onClick={()=>navigate("jobs")} style={{...btn("ghost","sm"),color:"rgba(255,255,255,0.8)",marginBottom:14}}>← Back to Jobs</button>
          <div style={{display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
            <div style={{width:60,height:60,borderRadius:14,background:"rgba(255,255,255,0.18)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:17}}>{job.logo}</div>
            <div>
              <h1 style={{color:"#fff",fontSize:"clamp(22px,4vw,30px)",fontWeight:800,margin:"0 0 6px"}}>{job.title}</h1>
              <div style={{color:"rgba(255,255,255,0.82)",display:"flex",gap:18,flexWrap:"wrap",fontSize:13}}>
                <span style={{display:"flex",alignItems:"center",gap:4}}><Building size={13}/>{job.company}</span>
                <span style={{display:"flex",alignItems:"center",gap:4}}><MapPin size={13}/>{job.location}</span>
                <span style={{display:"flex",alignItems:"center",gap:4}}><DollarSign size={13}/>{job.salary}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{maxWidth:940,margin:"0 auto",padding:"22px 20px",display:"grid",gridTemplateColumns:"1fr 270px",gap:18}}>
        <div>
          <div style={{...card,marginBottom:14}}>
            <h3 style={{fontWeight:700,color:C.text,marginBottom:12}}>About This Role</h3>
            <p style={{color:C.textSec,lineHeight:1.8,whiteSpace:"pre-line",fontSize:14}}>{job.description}</p>
          </div>
          {job.requirements?.length>0&&(
            <div style={card}>
              <h3 style={{fontWeight:700,color:C.text,marginBottom:14}}>Requirements</h3>
              {job.requirements.map((r,i)=>(
                <div key={i} style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-start"}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:C.primaryLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                    <CheckCircle size={11} color={C.primary}/>
                  </div>
                  <span style={{color:C.textSec,fontSize:14}}>{r}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div style={{...card,marginBottom:14}}>
            <h3 style={{fontWeight:700,color:C.text,marginBottom:14}}>Job Overview</h3>
            {[
              [Briefcase,"Job Type",job.type],
              [FileText,"Category",job.category],
              [MapPin,"Location",job.location],
              [DollarSign,"Salary",job.salary],
              [User,"Applicants",`${job.applicants} applied`],
              [Clock,"Posted",new Date(job.posted).toLocaleDateString()],
            ].map(([Icon,label,val])=>(
              <div key={label} style={{display:"flex",gap:11,marginBottom:13,alignItems:"center"}}>
                <div style={{width:32,height:32,borderRadius:8,background:C.primaryLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Icon size={13} color={C.primary}/>
                </div>
                <div><div style={{fontSize:10,color:C.textSec,textTransform:"uppercase",letterSpacing:.5}}>{label}</div><div style={{fontSize:13,fontWeight:600,color:C.text}}>{val}</div></div>
              </div>
            ))}
          </div>

          <div style={card}>
            {!user?(
              <>
                <p style={{color:C.textSec,fontSize:13,marginBottom:12}}>Log in to apply for this position.</p>
                <button onClick={()=>navigate("login")} style={{...btn("primary"),width:"100%",justifyContent:"center"}}>Log In to Apply</button>
              </>
            ):user.role==="employer"?(
              <p style={{color:C.textSec,fontSize:13}}>Viewing as employer.</p>
            ):applied?(
              <div style={{textAlign:"center",padding:"8px 0"}}>
                <div style={{width:48,height:48,borderRadius:"50%",background:C.greenLight,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 10px"}}><Check size={22} color={C.green}/></div>
                <div style={{fontWeight:700,color:C.green}}>Already Applied</div>
                <div style={{fontSize:12,color:C.textSec,marginTop:4}}>Application sent</div>
              </div>
            ):(
              <button onClick={()=>navigate("apply",{id:job.id})} style={{...btn("green","lg"),width:"100%",justifyContent:"center"}}>Apply Now <ArrowRight size={15}/></button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APPLY PAGE ───────────────────────────────────────────────
function ApplyPage({id}){
  const {jobs,navigate,user,applyJob,applications} = useApp();
  const job = jobs.find(j=>j.id===id);
  const [form, setForm] = useState({name:user?.name||"",email:user?.email||"",phone:"",coverLetter:"",resumeName:""});
  const [done, setDone] = useState(false);
  const [err,  setErr]  = useState("");

  if(!job) return <div style={{padding:40,textAlign:"center"}}>Job not found.</div>;
  if(!user){navigate("login");return null;}
  if(applications.some(a=>a.jobId===id&&a.candidateId===user.id)){
    return (
      <div style={{maxWidth:540,margin:"60px auto",padding:"0 20px",textAlign:"center"}}>
        <div style={card}><div style={{width:56,height:56,borderRadius:"50%",background:C.greenLight,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Check size={28} color={C.green}/></div>
          <h2 style={{color:C.text}}>Already Applied!</h2>
          <p style={{color:C.textSec}}>You've already submitted an application for <strong>{job.title}</strong>.</p>
          <button onClick={()=>navigate("jobs")} style={{...btn("primary"),marginTop:16}}>Browse More Jobs</button>
        </div>
      </div>
    );
  }

  const submit = () => {
    if(!form.name||!form.email||!form.coverLetter){setErr("Please fill all required fields.");return;}
    applyJob({jobId:id,candidateId:user.id,...form,appliedAt:new Date().toISOString(),status:"pending"});
    setDone(true);
  };

  if(done) return (
    <div style={{maxWidth:560,margin:"60px auto",padding:"0 20px",textAlign:"center"}}>
      <div style={card}>
        <div style={{width:60,height:60,borderRadius:"50%",background:C.greenLight,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Check size={28} color={C.green}/></div>
        <h2 style={{color:C.text,marginBottom:8}}>Application Submitted! 🎉</h2>
        <p style={{color:C.textSec}}>Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong> has been sent. We'll notify you of updates via email.</p>
        <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:20}}>
          <button onClick={()=>navigate("candidate")} style={btn("primary")}>My Applications</button>
          <button onClick={()=>navigate("jobs")} style={btn("outline")}>Browse More</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{background:C.bg,minHeight:"100vh",padding:"30px 20px"}}>
      <div style={{maxWidth:660,margin:"0 auto"}}>
        <button onClick={()=>navigate("job",{id})} style={{...btn("ghost","sm"),marginBottom:18}}>← Back to Job</button>
        <div style={{...card,marginBottom:14,display:"flex",gap:13,alignItems:"center"}}>
          <div style={{width:44,height:44,borderRadius:10,background:LOGO_COLORS[job.logo]||C.primary,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:13,flexShrink:0}}>{job.logo}</div>
          <div><div style={{fontWeight:700,fontSize:15,color:C.text}}>{job.title}</div><div style={{fontSize:13,color:C.textSec}}>{job.company} · {job.location}</div></div>
        </div>
        <div style={card}>
          <h2 style={{fontWeight:800,color:C.text,marginBottom:22}}>Submit Application</h2>
          {err&&<div style={{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:8,padding:"9px 13px",color:"#dc2626",fontSize:13,marginBottom:14}}>{err}</div>}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            <div><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Full Name *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inp}/></div>
            <div><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Email *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inp}/></div>
          </div>
          <div style={{marginBottom:14}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Phone</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+1 (555) 000-0000" style={inp}/></div>
          <div style={{marginBottom:14}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Cover Letter *</label><textarea value={form.coverLetter} onChange={e=>setForm({...form,coverLetter:e.target.value})} rows={5} placeholder="Tell us why you're the perfect fit…" style={{...inp,resize:"vertical"}}/></div>
          <div style={{marginBottom:22}}>
            <label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Resume / CV</label>
            <div style={{border:`2px dashed ${C.border}`,borderRadius:10,padding:"22px",textAlign:"center",cursor:"pointer",background:C.bg}} onClick={()=>setForm({...form,resumeName:"Resume_"+form.name.replace(/ /g,"_")+".pdf"})}>
              <Upload size={22} color={C.textSec} style={{display:"block",margin:"0 auto 8px"}}/>
              {form.resumeName?<div style={{color:C.green,fontWeight:600,fontSize:13}}><Check size={13} style={{verticalAlign:"middle"}}/> {form.resumeName}</div>:<><div style={{fontSize:14,fontWeight:600,color:C.text}}>Click to upload your resume</div><div style={{fontSize:12,color:C.textSec,marginTop:4}}>PDF, DOC, DOCX up to 10MB</div></>}
            </div>
          </div>
          <button onClick={submit} style={{...btn("green","lg"),width:"100%",justifyContent:"center"}}>Submit Application <ArrowRight size={15}/></button>
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────
function LoginPage(){
  const {navigate, login} = useApp();
  const [form, setForm] = useState({email:"",password:""});
  const [err,  setErr]  = useState("");
  const [load, setLoad] = useState(false);

  const go = () => {
    if(!form.email||!form.password){setErr("Please fill all fields.");return;}
    setLoad(true);
    setTimeout(()=>{if(!login(form.email,form.password)){setErr("Invalid email or password.");setLoad(false);}},600);
  };

  return (
    <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{textAlign:"center",marginBottom:26}}>
          <div style={{width:50,height:50,borderRadius:"50%",background:C.gradient,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><Search size={21} color="#fff"/></div>
          <h1 style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Welcome Back</h1>
          <p style={{color:C.textSec,fontSize:13}}>Sign in to your account</p>
        </div>
        <div style={card}>
          <div style={{background:C.primaryLight,borderRadius:8,padding:"10px 13px",marginBottom:14,fontSize:12,color:C.primary}}>
            <strong>Demo credentials:</strong><br/>Employer: employer@demo.com / demo123<br/>Candidate: candidate@demo.com / demo123
          </div>
          {err&&<div style={{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:8,padding:"9px 13px",color:"#dc2626",fontSize:13,marginBottom:12}}>{err}</div>}
          <div style={{marginBottom:13}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Email</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" style={inp} onKeyDown={e=>e.key==="Enter"&&go()}/></div>
          <div style={{marginBottom:20}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Password</label><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="••••••••" style={inp} onKeyDown={e=>e.key==="Enter"&&go()}/></div>
          <button onClick={go} disabled={load} style={{...btn("primary","lg"),width:"100%",justifyContent:"center",opacity:load?.8:1}}>{load?"Signing in…":"Sign In"}</button>
          <div style={{textAlign:"center",marginTop:14,fontSize:13,color:C.textSec}}>No account? <span onClick={()=>navigate("register")} style={{color:C.primary,fontWeight:600,cursor:"pointer"}}>Sign Up</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────────
function RegisterPage({defaultRole="candidate"}){
  const {navigate, register} = useApp();
  const [role, setRole] = useState(defaultRole);
  const [form, setForm] = useState({name:"",email:"",password:"",company:"",title:""});
  const [err,  setErr]  = useState("");

  const go = () => {
    if(!form.name||!form.email||!form.password){setErr("Please fill required fields.");return;}
    if(form.password.length<6){setErr("Password must be at least 6 characters.");return;}
    register({...form,role});
  };

  return (
    <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:460}}>
        <div style={{textAlign:"center",marginBottom:24}}><h1 style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:4}}>Create Account</h1><p style={{color:C.textSec,fontSize:13}}>Join thousands of job seekers and employers</p></div>
        <div style={{display:"flex",background:"#fff",borderRadius:10,border:`1px solid ${C.border}`,padding:4,marginBottom:18}}>
          {["candidate","employer"].map(r=>(
            <button key={r} onClick={()=>setRole(r)} style={{flex:1,padding:"10px",border:"none",borderRadius:8,cursor:"pointer",background:role===r?C.primary:"transparent",color:role===r?"#fff":C.textSec,fontWeight:600,fontSize:13,transition:"all 0.18s",fontFamily:"inherit"}}>
              {r==="candidate"?"👤 Job Seeker":"🏢 Employer"}
            </button>
          ))}
        </div>
        <div style={card}>
          {err&&<div style={{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:8,padding:"9px 13px",color:"#dc2626",fontSize:13,marginBottom:12}}>{err}</div>}
          <div style={{marginBottom:13}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Full Name *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name" style={inp}/></div>
          {role==="employer"&&<div style={{marginBottom:13}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Company Name</label><input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Your company" style={inp}/></div>}
          {role==="candidate"&&<div style={{marginBottom:13}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Job Title</label><input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Software Engineer" style={inp}/></div>}
          <div style={{marginBottom:13}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Email *</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" style={inp}/></div>
          <div style={{marginBottom:20}}><label style={{display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:5}}>Password *</label><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Min 6 characters" style={inp}/></div>
          <button onClick={go} style={{...btn("primary","lg"),width:"100%",justifyContent:"center"}}>Create Account</button>
          <div style={{textAlign:"center",marginTop:14,fontSize:13,color:C.textSec}}>Have an account? <span onClick={()=>navigate("login")} style={{color:C.primary,fontWeight:600,cursor:"pointer"}}>Sign In</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── EMPLOYER DASHBOARD ───────────────────────────────────────
function EmployerDashboard(){
  const {user, jobs, navigate, addJob, deleteJob, applications} = useApp();
  const [tab,         setTab]         = useState("overview");
  const [modal,       setModal]       = useState(false);
  const [jobForm,     setJobForm]     = useState({title:"",company:"",location:"",type:"Full-time",category:"Technology",salary:"",description:"",requirements:""});
  const [formErr,     setFormErr]     = useState("");

  if(!user||user.role!=="employer"){navigate("login");return null;}

  const myJobs = jobs.filter(j=>j.employerId===user.id);
  const myApps = applications.filter(a=>myJobs.some(j=>j.id===a.jobId));

  useEffect(()=>{ setJobForm(f=>({...f,company:user.company||""})); },[user.company]);

  const postJob = () => {
    if(!jobForm.title||!jobForm.location||!jobForm.description){setFormErr("Please fill required fields.");return;}
    addJob({...jobForm,employerId:user.id,id:"j"+Date.now(),posted:new Date().toISOString().split("T")[0],featured:false,applicants:0,logo:(jobForm.company||"JB").slice(0,2).toUpperCase(),requirements:jobForm.requirements.split("\n").filter(Boolean)});
    setModal(false);setFormErr("");setJobForm({title:"",company:user.company||"",location:"",type:"Full-time",category:"Technology",salary:"",description:"",requirements:""});setTab("jobs");
  };

  const TABS = [{id:"overview",label:"Overview",icon:Home},{id:"jobs",label:"My Jobs",icon:Briefcase},{id:"applications",label:"Applications",icon:FileText}];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <div style={{background:C.gradient,padding:"22px 20px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div style={{display:"flex",gap:13,alignItems:"center"}}>
            <Avatar name={user.name} size={46}/>
            <div><div style={{color:"#fff",fontWeight:800,fontSize:17}}>{user.name}</div><div style={{color:"rgba(255,255,255,0.72)",fontSize:12}}>{user.company||"Employer Account"}</div></div>
          </div>
          <button onClick={()=>setModal(true)} style={btn("green","md")}><Plus size={15}/>Post New Job</button>
        </div>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"22px 20px"}}>
        {/* Tabs */}
        <div style={{display:"flex",gap:3,background:"#fff",borderRadius:10,padding:4,border:`1px solid ${C.border}`,marginBottom:20,width:"fit-content"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 15px",border:"none",borderRadius:8,cursor:"pointer",background:tab===t.id?C.primary:"transparent",color:tab===t.id?"#fff":C.textSec,fontWeight:600,fontSize:12,transition:"all 0.18s",fontFamily:"inherit"}}>
              <t.icon size={13}/>{t.label}
            </button>
          ))}
        </div>

        {tab==="overview"&&(
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14,marginBottom:22}}>
              {[
                {label:"Active Jobs",val:myJobs.length,color:C.primary,icon:Briefcase},
                {label:"Total Applications",val:myApps.length,color:C.green,icon:FileText},
                {label:"Pending Review",val:myApps.filter(a=>a.status==="pending").length,color:C.orange,icon:Clock},
              ].map(s=>(
                <div key={s.label} style={card}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div><div style={{fontSize:12,color:C.textSec,marginBottom:4}}>{s.label}</div><div style={{fontSize:30,fontWeight:800,color:s.color}}>{s.val}</div></div>
                    <div style={{width:38,height:38,borderRadius:9,background:s.color+"18",display:"flex",alignItems:"center",justifyContent:"center"}}><s.icon size={16} color={s.color}/></div>
                  </div>
                </div>
              ))}
            </div>
            <div style={card}>
              <h3 style={{fontWeight:700,color:C.text,marginBottom:14}}>Recent Applications</h3>
              {myApps.length===0?<div style={{textAlign:"center",padding:"28px",color:C.textSec,fontSize:13}}>No applications yet — post a job to get started.</div>:
                myApps.slice(0,5).map((app,i)=>{const j=jobs.find(x=>x.id===app.jobId);return(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:11,padding:"10px 0",borderBottom:i<4?`1px solid ${C.border}`:"none"}}>
                    <Avatar name={app.name} size={34} color={["#1a56db","#7c3aed","#059669","#dc2626","#d97706"][i%5]}/>
                    <div style={{flex:1}}><div style={{fontWeight:600,fontSize:13,color:C.text}}>{app.name}</div><div style={{fontSize:11,color:C.textSec}}>{j?.title}</div></div>
                    <span style={badge(app.status==="pending"?"orange":"green")}>{app.status}</span>
                  </div>
                );})}
            </div>
          </div>
        )}

        {tab==="jobs"&&(
          myJobs.length===0?(
            <div style={{...card,textAlign:"center",padding:"50px 20px"}}>
              <Briefcase size={36} color={C.textSec} style={{opacity:.3,display:"block",margin:"0 auto 12px"}}/>
              <div style={{fontWeight:600,fontSize:15,color:C.text}}>No jobs posted yet</div>
              <button onClick={()=>setModal(true)} style={{...btn("primary","sm"),marginTop:14}}><Plus size={13}/>Post Your First Job</button>
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:11}}>
              {myJobs.map(j=>(
                <div key={j.id} style={{...card,display:"flex",gap:13,alignItems:"center",flexWrap:"wrap"}}>
                  <div style={{width:42,height:42,borderRadius:9,background:LOGO_COLORS[j.logo]||C.primary,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:12,flexShrink:0}}>{j.logo}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:14,color:C.text}}>{j.title}</div>
                    <div style={{fontSize:12,color:C.textSec,display:"flex",gap:12,marginTop:2,flexWrap:"wrap"}}>
                      <span><MapPin size={10} style={{verticalAlign:"middle"}}/> {j.location}</span>
                      <span><User size={10} style={{verticalAlign:"middle"}}/> {applications.filter(a=>a.jobId===j.id).length} apps</span>
                      <span><Clock size={10} style={{verticalAlign:"middle"}}/> {new Date(j.posted).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:7}}>
                    <button onClick={()=>navigate("job",{id:j.id})} style={btn("outline","sm")}><Eye size={12}/></button>
                    <button onClick={()=>deleteJob(j.id)} style={{...btn("ghost","sm"),color:"#ef4444"}}><Trash2 size={12}/></button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {tab==="applications"&&(
          <div style={card}>
            <h3 style={{fontWeight:700,color:C.text,marginBottom:14}}>All Applications ({myApps.length})</h3>
            {myApps.length===0?<div style={{textAlign:"center",padding:"36px",color:C.textSec,fontSize:13}}>No applications received yet.</div>:(
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead><tr style={{background:C.bg}}>
                    {["Applicant","Job","Date","Status"].map(h=><th key={h} style={{padding:"9px 11px",textAlign:"left",fontWeight:600,color:C.textSec,borderBottom:`1px solid ${C.border}`,whiteSpace:"nowrap"}}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {myApps.map((app,i)=>{const j=jobs.find(x=>x.id===app.jobId);return(
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}`}}>
                        <td style={{padding:"11px"}}><div style={{display:"flex",gap:8,alignItems:"center"}}><Avatar name={app.name} size={26} color={["#1a56db","#7c3aed","#059669"][i%3]}/><div><div style={{fontWeight:600}}>{app.name}</div><div style={{color:C.textSec,fontSize:11}}>{app.email}</div></div></div></td>
                        <td style={{padding:"11px",color:C.text}}>{j?.title}</td>
                        <td style={{padding:"11px",color:C.textSec,whiteSpace:"nowrap"}}>{new Date(app.appliedAt).toLocaleDateString()}</td>
                        <td style={{padding:"11px"}}><span style={badge(app.status==="pending"?"orange":"green")}>{app.status}</span></td>
                      </tr>
                    );})}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Post Job Modal */}
      {modal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.48)",display:"flex",alignItems:"center",justifyContent:"center",padding:20,zIndex:1000}} onClick={e=>e.target===e.currentTarget&&(setModal(false),setFormErr(""))}>
          <div style={{background:"#fff",borderRadius:16,padding:26,width:"100%",maxWidth:560,maxHeight:"90vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <h2 style={{fontWeight:800,color:C.text,margin:0}}>Post New Job</h2>
              <button onClick={()=>{setModal(false);setFormErr("");}} style={{...btn("ghost","sm"),padding:4}}><X size={17}/></button>
            </div>
            {formErr&&<div style={{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:8,padding:"9px 13px",color:"#dc2626",fontSize:13,marginBottom:13}}>{formErr}</div>}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Job Title *</label><input value={jobForm.title} onChange={e=>setJobForm({...jobForm,title:e.target.value})} placeholder="e.g. Senior Developer" style={inp}/></div>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Company *</label><input value={jobForm.company} onChange={e=>setJobForm({...jobForm,company:e.target.value})} style={inp}/></div>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Location *</label><input value={jobForm.location} onChange={e=>setJobForm({...jobForm,location:e.target.value})} placeholder="City or Remote" style={inp}/></div>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Salary</label><input value={jobForm.salary} onChange={e=>setJobForm({...jobForm,salary:e.target.value})} placeholder="e.g. $80k–$100k" style={inp}/></div>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Job Type</label><select value={jobForm.type} onChange={e=>setJobForm({...jobForm,type:e.target.value})} style={inp}>{JOB_TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Category</label><select value={jobForm.category} onChange={e=>setJobForm({...jobForm,category:e.target.value})} style={inp}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
            </div>
            <div style={{marginBottom:12}}><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Description *</label><textarea value={jobForm.description} onChange={e=>setJobForm({...jobForm,description:e.target.value})} rows={4} placeholder="Describe the role and responsibilities…" style={{...inp,resize:"vertical"}}/></div>
            <div style={{marginBottom:18}}><label style={{display:"block",fontSize:12,fontWeight:600,color:C.text,marginBottom:4}}>Requirements (one per line)</label><textarea value={jobForm.requirements} onChange={e=>setJobForm({...jobForm,requirements:e.target.value})} rows={3} placeholder={"5+ years experience\nTypeScript\nStrong communication"} style={{...inp,resize:"vertical"}}/></div>
            <div style={{display:"flex",gap:9,justifyContent:"flex-end"}}>
              <button onClick={()=>{setModal(false);setFormErr("");}} style={btn("ghost")}>Cancel</button>
              <button onClick={postJob} style={btn("green")}>Post Job</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CANDIDATE DASHBOARD ──────────────────────────────────────
function CandidateDashboard(){
  const {user, navigate, jobs, applications} = useApp();
  const [tab, setTab] = useState("overview");
  if(!user||user.role!=="candidate"){navigate("login");return null;}
  const myApps = applications.filter(a=>a.candidateId===user.id).map(a=>({...a,job:jobs.find(j=>j.id===a.jobId)}));
  const TABS=[{id:"overview",label:"Overview",icon:Home},{id:"applications",label:"My Applications",icon:FileText},{id:"profile",label:"Profile",icon:User}];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <div style={{background:C.gradient,padding:"22px 20px"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div style={{display:"flex",gap:13,alignItems:"center"}}>
            <Avatar name={user.name} size={46}/>
            <div><div style={{color:"#fff",fontWeight:800,fontSize:17}}>{user.name}</div><div style={{color:"rgba(255,255,255,0.72)",fontSize:12}}>{user.title||"Job Seeker"}</div></div>
          </div>
          <button onClick={()=>navigate("jobs")} style={btn("green","md")}><Search size={14}/>Find Jobs</button>
        </div>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"22px 20px"}}>
        <div style={{display:"flex",gap:3,background:"#fff",borderRadius:10,padding:4,border:`1px solid ${C.border}`,marginBottom:20,width:"fit-content"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 15px",border:"none",borderRadius:8,cursor:"pointer",background:tab===t.id?C.primary:"transparent",color:tab===t.id?"#fff":C.textSec,fontWeight:600,fontSize:12,transition:"all 0.18s",fontFamily:"inherit"}}>
              <t.icon size={13}/>{t.label}
            </button>
          ))}
        </div>

        {tab==="overview"&&(
          <div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14,marginBottom:22}}>
              {[
                {label:"Applications Sent",val:myApps.length,color:C.primary,icon:FileText},
                {label:"Under Review",val:myApps.filter(a=>a.status==="pending").length,color:C.orange,icon:Clock},
                {label:"Shortlisted",val:myApps.filter(a=>a.status==="approved").length,color:C.green,icon:CheckCircle},
              ].map(s=>(
                <div key={s.label} style={card}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div><div style={{fontSize:12,color:C.textSec,marginBottom:4}}>{s.label}</div><div style={{fontSize:30,fontWeight:800,color:s.color}}>{s.val}</div></div>
                    <div style={{width:38,height:38,borderRadius:9,background:s.color+"18",display:"flex",alignItems:"center",justifyContent:"center"}}><s.icon size={16} color={s.color}/></div>
                  </div>
                </div>
              ))}
            </div>
            <div style={card}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <h3 style={{fontWeight:700,color:C.text,margin:0}}>Recent Applications</h3>
                <button onClick={()=>setTab("applications")} style={{...btn("ghost","sm"),color:C.primary,fontSize:12}}>View All</button>
              </div>
              {myApps.length===0?(
                <div style={{textAlign:"center",padding:"28px",color:C.textSec}}>
                  <Search size={28} style={{opacity:.25,display:"block",margin:"0 auto 8px"}}/>
                  <div style={{fontSize:13}}>No applications yet</div>
                  <button onClick={()=>navigate("jobs")} style={{...btn("primary","sm"),marginTop:12}}>Browse Jobs</button>
                </div>
              ):myApps.slice(0,4).map((app,i)=>app.job&&(
                <div key={i} style={{display:"flex",gap:11,padding:"10px 0",borderBottom:i<Math.min(myApps.length,4)-1?`1px solid ${C.border}`:"none",alignItems:"center"}}>
                  <div style={{width:34,height:34,borderRadius:8,background:LOGO_COLORS[app.job.logo]||C.primary,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:11,flexShrink:0}}>{app.job.logo}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:600,fontSize:13,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{app.job.title}</div>
                    <div style={{fontSize:11,color:C.textSec}}>{app.job.company} · {new Date(app.appliedAt).toLocaleDateString()}</div>
                  </div>
                  <span style={badge(app.status==="pending"?"orange":"green")}>{app.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="applications"&&(
          <div style={card}>
            <h3 style={{fontWeight:700,color:C.text,marginBottom:14}}>All Applications ({myApps.length})</h3>
            {myApps.length===0?(
              <div style={{textAlign:"center",padding:"36px",color:C.textSec}}>
                <FileText size={28} style={{opacity:.25,display:"block",margin:"0 auto 8px"}}/>
                <div style={{fontSize:13}}>You haven't applied to any jobs yet.</div>
                <button onClick={()=>navigate("jobs")} style={{...btn("primary","sm"),marginTop:12}}>Find Jobs</button>
              </div>
            ):myApps.map((app,i)=>app.job&&(
              <div key={i} style={{display:"flex",gap:13,padding:"13px 0",borderBottom:i<myApps.length-1?`1px solid ${C.border}`:"none",alignItems:"center",flexWrap:"wrap"}}>
                <div style={{width:42,height:42,borderRadius:9,background:LOGO_COLORS[app.job.logo]||C.primary,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:12,flexShrink:0}}>{app.job.logo}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:14,color:C.text}}>{app.job.title}</div>
                  <div style={{fontSize:12,color:C.textSec}}>{app.job.company} · {app.job.location}</div>
                  <div style={{fontSize:11,color:C.textSec,marginTop:2}}>Applied {new Date(app.appliedAt).toLocaleDateString()}</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:7}}>
                  <span style={badge(app.status==="pending"?"orange":"green")}>{app.status}</span>
                  <button onClick={()=>navigate("job",{id:app.jobId})} style={{...btn("ghost","sm"),color:C.primary,fontSize:11}}>View Job</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==="profile"&&(
          <div style={{maxWidth:520}}>
            <div style={card}>
              <h3 style={{fontWeight:700,color:C.text,marginBottom:18}}>Profile Information</h3>
              <div style={{display:"flex",gap:14,marginBottom:20,alignItems:"center"}}>
                <Avatar name={user.name} size={60}/>
                <div>
                  <div style={{fontWeight:700,fontSize:17,color:C.text}}>{user.name}</div>
                  <div style={{color:C.textSec,fontSize:13}}>{user.title||"Job Seeker"}</div>
                  <div style={{color:C.textSec,fontSize:12}}>{user.email}</div>
                </div>
              </div>
              {[["Full Name",user.name],["Email",user.email],["Job Title",user.title||"Not set"],["Location",user.location||"Not set"]].map(([l,v])=>(
                <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"11px 13px",background:C.bg,borderRadius:8,marginBottom:8}}>
                  <span style={{fontSize:12,color:C.textSec}}>{l}</span>
                  <span style={{fontSize:13,fontWeight:600,color:C.text}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────
function Footer(){
  return (
    <footer style={{background:"#0f172a",color:"#94a3b8",padding:"40px 20px 18px"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:26,marginBottom:28}}>
          <div>
            <div style={{fontWeight:800,color:"#fff",fontSize:15,marginBottom:10}}>Job Board</div>
            <p style={{fontSize:13,lineHeight:1.6,margin:0}}>Find your dream job or the perfect candidate. We connect talent with opportunity.</p>
          </div>
          {[
            {title:"For Seekers",links:["Browse Jobs","Companies","Resume Upload","Career Resources"]},
            {title:"For Employers",links:["Post a Job","Employer Dashboard","Pricing","Talent Search"]},
            {title:"Company",links:["About Us","Blog","Contact","Privacy Policy"]},
          ].map(col=>(
            <div key={col.title}>
              <div style={{fontWeight:700,color:"#fff",fontSize:12,marginBottom:10}}>{col.title}</div>
              {col.links.map(l=><div key={l} style={{fontSize:12,marginBottom:7,cursor:"pointer"}} onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="#94a3b8"}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{borderTop:"1px solid #1e293b",paddingTop:14,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6,fontSize:11}}>
          <span>© 2026 Job Board. All rights reserved.</span>
          <span>Made with ❤️ for job seekers everywhere</span>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────
export default function App(){
  const [page,         setPage]         = useState("home");
  const [params,       setParams]       = useState({});
  const [user,         setUser]         = useState(null);
  const [jobs,         setJobs]         = useState([]);
  const [applications, setApplications] = useState([]);
  const [users,        setUsers]        = useState(SEED_USERS);
  const [notif,        setNotif]        = useState(null);

  useEffect(()=>{
    try{
      const sj=localStorage.getItem("jb_jobs"); setJobs(sj?JSON.parse(sj):SEED_JOBS);
      const sa=localStorage.getItem("jb_apps"); setApplications(sa?JSON.parse(sa):[]);
      const su=localStorage.getItem("jb_users"); setUsers(su?JSON.parse(su):SEED_USERS);
      const sc=localStorage.getItem("jb_user"); if(sc) setUser(JSON.parse(sc));
    }catch{setJobs(SEED_JOBS);}
  },[]);

  const save=(key,val)=>{ try{localStorage.setItem(key,JSON.stringify(val));}catch{} };

  const notify=(msg,type="success")=>{setNotif({msg,type});setTimeout(()=>setNotif(null),3000);};
  const navigate=(p,par={})=>{setPage(p);setParams(par);window.scrollTo(0,0);};

  const login=(email,password)=>{
    const u=(JSON.parse(localStorage.getItem("jb_users")||"null")||users).find(u=>u.email===email&&u.password===password);
    if(u){setUser(u);save("jb_user",u);navigate(u.role==="employer"?"employer":"candidate");return true;}
    return false;
  };

  const register=(data)=>{
    const nu={...data,id:"u"+Date.now()};
    const up=[...users,nu];setUsers(up);save("jb_users",up);
    setUser(nu);save("jb_user",nu);
    notify("Account created!");
    navigate(nu.role==="employer"?"employer":"candidate");
  };

  const logout=()=>{setUser(null);localStorage.removeItem("jb_user");navigate("home");notify("Logged out","info");};

  const addJob=(j)=>{const up=[...jobs,j];setJobs(up);save("jb_jobs",up);notify("Job posted!");};
  const deleteJob=(id)=>{const up=jobs.filter(j=>j.id!==id);setJobs(up);save("jb_jobs",up);notify("Job deleted","info");};
  const applyJob=(app)=>{const up=[...applications,app];setApplications(up);save("jb_apps",up);notify("Application submitted! 🎉");};

  const ctx={page,params,navigate,user,login,logout,register,jobs,addJob,deleteJob,applications,applyJob};

  const renderPage=()=>{switch(page){
    case"home":       return <HomePage/>;
    case"jobs":       return <JobsPage initSearch={params.search||""} initLocation={params.location||""} initCategory={params.category||""}/>;
    case"job":        return <JobDetailPage id={params.id}/>;
    case"login":      return <LoginPage/>;
    case"register":   return <RegisterPage defaultRole={params.role||"candidate"}/>;
    case"employer":   return <EmployerDashboard/>;
    case"candidate":  return <CandidateDashboard/>;
    case"apply":      return <ApplyPage id={params.id}/>;
    default:          return <HomePage/>;
  }};

  return (
    <Ctx.Provider value={ctx}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body,input,select,textarea,button{font-family:'DM Sans','Segoe UI',sans-serif;}
        @media(max-width:700px){
          #desk-nav{display:none!important;}
          #mob-btn{display:flex!important;}
          #sidebar{display:none!important;}
        }
      `}</style>

      {/* Toast */}
      {notif&&(
        <div style={{position:"fixed",top:18,right:18,background:notif.type==="success"?C.green:notif.type==="info"?C.primary:"#ef4444",color:"#fff",padding:"11px 18px",borderRadius:10,fontSize:13,fontWeight:600,boxShadow:"0 8px 28px rgba(0,0,0,0.18)",zIndex:9999,display:"flex",alignItems:"center",gap:8,animation:"slideIn .25s ease"}}>
          <Check size={15}/>{notif.msg}
        </div>
      )}

      <Navbar/>
      {renderPage()}
    </Ctx.Provider>
  );
}
