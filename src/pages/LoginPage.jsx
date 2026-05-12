import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock, faRightToBracket, faEye, faEyeSlash, faShield, faBuildingColumns, faUser } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';

const demos = [
  { role:'Admin',   icon:faShield,          email:'admin@localhost.ac', password:'react123', color:'var(--navy)' },
  { role:'Manager', icon:faBuildingColumns, email:'alice@mbeccul.cm',   password:'manager1', color:'var(--info)' },
  { role:'Client',  icon:faUser,            email:'etabi@mbeccul.cm',   password:'client1',  color:'var(--success)' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      const role = result.user.role;
      if (role === 'client') navigate('/client/dashboard');
      else navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  const fillDemo = (email, password) => setForm({ email, password });

  return (
    <div style={{ display:'flex', minHeight:'100vh', fontFamily:'var(--font-body)' }}>
      {/* Left */}
      <div style={{ flex:'0 0 44%', background:'linear-gradient(145deg, var(--navy) 0%, var(--navy-light) 100%)', display:'flex', flexDirection:'column', padding:'60px', justifyContent:'space-between', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', bottom:'-60px', right:'-60px', width:'300px', height:'300px', borderRadius:'50%', border:'1px solid rgba(201,168,76,0.1)' }} />
        <Link to="/" style={{ fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:700, color:'#fff' }}>MBECCUL</Link>
        <div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'38px', fontWeight:700, color:'#fff', lineHeight:1.2, marginBottom:'14px' }}>Welcome<br/>back.</h2>
          <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.5)', lineHeight:1.7, maxWidth:'300px', marginBottom:'36px' }}>Sign in to access the MBECCUL staff dashboard and manage member accounts.</p>

          <p style={{ fontSize:'11px', color:'var(--gold-light)', fontWeight:600, letterSpacing:'1.5px', textTransform:'uppercase', marginBottom:'12px' }}>Quick Demo Access</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {demos.map(({ role, icon, email, password, color }) => (
              <button key={role} onClick={() => fillDemo(email, password)} style={{ display:'flex', alignItems:'center', gap:'12px', background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'10px', padding:'11px 14px', cursor:'pointer', transition:'background var(--transition)', textAlign:'left' }}
                onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.13)'}
                onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.07)'}
              >
                <div style={{ width:'32px', height:'32px', borderRadius:'8px', background: color+'22', border:`1px solid ${color}44`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <FontAwesomeIcon icon={icon} style={{ fontSize:'13px', color }} />
                </div>
                <div>
                  <div style={{ fontSize:'12px', fontWeight:600, color:'#fff' }}>{role}</div>
                  <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.4)' }}>{email}</div>
                </div>
                <div style={{ marginLeft:'auto', fontSize:'11px', color:'rgba(255,255,255,0.3)' }}>Click to fill →</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.2)' }}>© 2025 MBECCUL · Localhost Academy</div>
      </div>

      {/* Right */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:'40px' }}>
        <div style={{ width:'100%', maxWidth:'380px', animation:'fadeUp 0.4s ease both' }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'28px', fontWeight:700, color:'var(--text-primary)', marginBottom:'6px' }}>Sign In</h1>
          <p style={{ fontSize:'14px', color:'var(--text-muted)', marginBottom:'32px' }}>
            Don't have an account? <Link to="/signup" style={{ color:'var(--navy)', fontWeight:600 }}>Sign Up</Link>
          </p>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom:'18px' }}>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Email Address</label>
              <div style={{ position:'relative' }}>
                <FontAwesomeIcon icon={faEnvelope} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', fontSize:'13px', color:'var(--text-muted)' }} />
                <input type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})} placeholder="your@email.com"
                  style={{ width:'100%', padding:'12px 14px 12px 40px', border:'1.5px solid var(--border)', borderRadius:'9px', fontSize:'14px', background:'var(--surface)', outline:'none', color:'var(--text-primary)', transition:'border var(--transition)' }}
                  onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
              </div>
            </div>
            <div style={{ marginBottom:'14px' }}>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Password</label>
              <div style={{ position:'relative' }}>
                <FontAwesomeIcon icon={faLock} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', fontSize:'13px', color:'var(--text-muted)' }} />
                <input type={showPass?'text':'password'} required value={form.password} onChange={e => setForm({...form,password:e.target.value})} placeholder="••••••••"
                  style={{ width:'100%', padding:'12px 40px', border:'1.5px solid var(--border)', borderRadius:'9px', fontSize:'14px', background:'var(--surface)', outline:'none', color:'var(--text-primary)', transition:'border var(--transition)' }}
                  onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
                <button type="button" onClick={()=>setShowPass(p=>!p)} style={{ position:'absolute', right:'14px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-muted)', padding:0, cursor:'pointer' }}>
                  <FontAwesomeIcon icon={showPass?faEyeSlash:faEye} style={{ fontSize:'13px' }} />
                </button>
              </div>
            </div>
            <div style={{ textAlign:'right', marginBottom:'24px' }}>
              <Link to="/forgot-password" style={{ fontSize:'13px', color:'var(--navy)', fontWeight:500 }}>Forgot password?</Link>
            </div>
            {error && <div style={{ background:'var(--danger-bg)', border:'1px solid var(--danger)', borderRadius:'8px', padding:'11px 14px', fontSize:'13px', color:'var(--danger)', marginBottom:'18px' }}>{error}</div>}
            <button type="submit" disabled={loading} style={{ width:'100%', background:'var(--navy)', color:'#fff', border:'none', borderRadius:'10px', padding:'13px', fontSize:'15px', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', opacity:loading?0.75:1 }}>
              <FontAwesomeIcon icon={faRightToBracket} /> {loading?'Signing in…':'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
