import { NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartLine, faUsers, faArrowRightArrowLeft, faChartBar,
  faRightFromBracket, faSun, faMoon, faShield, faBars, faXmark,
  faCodeBranch, faUserGroup, faWallet, faHome,
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

// Links per role
const adminLinks = [
  { to:'/dashboard',        label:'Dashboard',    icon:faChartLine },
  { to:'/branches',         label:'Branches',     icon:faCodeBranch },
  { to:'/users',            label:'Users',        icon:faUserGroup },
  { to:'/accounts',         label:'Accounts',     icon:faUsers },
  { to:'/transactions',     label:'Transactions', icon:faArrowRightArrowLeft },
  { to:'/reports',          label:'Reports',      icon:faChartBar },
];

const managerLinks = [
  { to:'/dashboard',        label:'Dashboard',    icon:faChartLine },
  { to:'/accounts',         label:'Accounts',     icon:faUsers },
  { to:'/transactions',     label:'Transactions', icon:faArrowRightArrowLeft },
  { to:'/reports',          label:'Reports',      icon:faChartBar },
];

const clientLinks = [
  { to:'/client/dashboard', label:'My Dashboard', icon:faHome },
  { to:'/client/accounts',  label:'My Accounts',  icon:faWallet },
  { to:'/client/transactions', label:'History',   icon:faArrowRightArrowLeft },
];

const roleColors = { admin:'var(--gold)', manager:'var(--info)', client:'var(--success)' };
const roleLabels = { admin:'System Admin', manager:'Branch Manager', client:'Member' };

export default function Navbar() {
  const { user, logout, isAdmin, isManager, isClient } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const links = isAdmin ? adminLinks : isManager ? managerLinks : clientLinks;
  const roleColor = roleColors[user?.role] || 'var(--gold)';

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside style={{ width:collapsed?'64px':'var(--sidebar-width)', minHeight:'100vh', background:'var(--navy)', display:'flex', flexDirection:'column', flexShrink:0, transition:'width 0.25s ease', overflow:'hidden', position:'relative', zIndex:10 }}>
      {/* Logo */}
      <div style={{ padding:collapsed?'24px 0':'28px 20px 20px', borderBottom:'1px solid rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:collapsed?'center':'space-between' }}>
        {!collapsed && (
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'17px', fontWeight:700, color:'#fff' }}>MBECCUL</div>
            <div style={{ fontSize:'10px', color:'var(--gold-light)', letterSpacing:'2px', textTransform:'uppercase', marginTop:'2px' }}>Credit Union</div>
          </div>
        )}
        <button onClick={()=>setCollapsed(c=>!c)} style={{ background:'rgba(255,255,255,0.08)', border:'none', color:'#fff', width:'30px', height:'30px', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, cursor:'pointer' }}>
          <FontAwesomeIcon icon={collapsed?faBars:faXmark} style={{ fontSize:'12px' }} />
        </button>
      </div>

      {/* Role badge */}
      {!collapsed && user && (
        <div style={{ margin:'12px 16px 4px', padding:'7px 12px', background:`${roleColor}18`, border:`1px solid ${roleColor}30`, borderRadius:'8px', display:'flex', alignItems:'center', gap:'8px' }}>
          <FontAwesomeIcon icon={faShield} style={{ fontSize:'11px', color:roleColor }} />
          <span style={{ fontSize:'11px', fontWeight:600, color:roleColor, textTransform:'uppercase', letterSpacing:'0.5px' }}>{roleLabels[user.role]}</span>
        </div>
      )}

      {/* Nav links */}
      <nav style={{ flex:1, padding:'8px 0' }}>
        {links.map(({ to, label, icon }) => (
          <NavLink key={to} to={to} end={to==='/dashboard'||to==='/client/dashboard'} style={({ isActive }) => ({
            display:'flex', alignItems:'center', gap:'12px',
            padding:collapsed?'13px 0':'12px 20px',
            justifyContent:collapsed?'center':'flex-start',
            color:isActive?'#fff':'rgba(255,255,255,0.5)',
            background:isActive?'rgba(201,168,76,0.15)':'transparent',
            borderLeft:isActive?`3px solid ${roleColor}`:'3px solid transparent',
            fontSize:'13.5px', fontWeight:isActive?600:400,
            transition:'all var(--transition)', whiteSpace:'nowrap',
          })}>
            <FontAwesomeIcon icon={icon} style={{ fontSize:'14px', flexShrink:0 }} />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)', padding:collapsed?'14px 0':'14px 16px' }}>
        {!collapsed && user && (
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'14px' }}>
            <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:roleColor, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <span style={{ fontSize:'14px', fontWeight:700, color:'var(--navy)' }}>{user.name.charAt(0)}</span>
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ fontSize:'13px', fontWeight:600, color:'#fff', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user.name}</div>
              <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.4)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user.email}</div>
            </div>
          </div>
        )}
        <button onClick={toggleTheme} style={{ display:'flex', alignItems:'center', gap:'10px', justifyContent:collapsed?'center':'flex-start', width:'100%', background:'rgba(255,255,255,0.07)', border:'none', color:'rgba(255,255,255,0.6)', borderRadius:'8px', padding:collapsed?'9px 0':'9px 12px', fontSize:'13px', marginBottom:'6px', cursor:'pointer' }}>
          <FontAwesomeIcon icon={theme==='light'?faMoon:faSun} />
          {!collapsed && (theme==='light'?'Dark Mode':'Light Mode')}
        </button>
        <button onClick={handleLogout} style={{ display:'flex', alignItems:'center', gap:'10px', justifyContent:collapsed?'center':'flex-start', width:'100%', background:'none', border:'none', color:'rgba(255,255,255,0.45)', borderRadius:'8px', padding:collapsed?'9px 0':'9px 12px', fontSize:'13px', cursor:'pointer' }}>
          <FontAwesomeIcon icon={faRightFromBracket} />
          {!collapsed && 'Sign Out'}
        </button>
      </div>
    </aside>
  );
}
