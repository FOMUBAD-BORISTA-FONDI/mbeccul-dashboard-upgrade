import { useState } from 'react';
import { useBank } from '../context/BankContext';
import PageHeader from '../components/PageHeader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash, faShield, faBuildingColumns, faUser, faSearch, faXmark, faCheck, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { formatDate } from '../utils/formatters';

const roleConfig = {
  admin:   { label:'Admin',   icon:faShield,          color:'var(--navy)',    bg:'rgba(11,28,61,0.1)' },
  manager: { label:'Manager', icon:faBuildingColumns, color:'var(--info)',    bg:'var(--info-bg)' },
  client:  { label:'Client',  icon:faUser,            color:'var(--success)', bg:'var(--success-bg)' },
};

function UserModal({ user, onSave, onClose, branches }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'client', branchId:'', phone:'', status:'active', ...user });
  const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:'8px', fontSize:'14px', background:'var(--bg)', outline:'none', color:'var(--text-primary)' };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:'20px' }}>
      <div style={{ background:'var(--surface)', borderRadius:'var(--radius-lg)', padding:'32px', width:'100%', maxWidth:'460px', boxShadow:'var(--shadow-lg)', animation:'fadeUp 0.3s ease both', maxHeight:'90vh', overflowY:'auto' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>{user?.id ? 'Edit User' : 'New User'}</h2>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }}><FontAwesomeIcon icon={faXmark} /></button>
        </div>
        <form onSubmit={e=>{e.preventDefault();onSave(form);}}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px' }}>
            <div style={{ gridColumn:'1/-1' }}>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Full Name *</label>
              <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Emmanuel Tabi" style={inp} onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Email *</label>
              <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="user@mbeccul.cm" style={inp} onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Phone</label>
              <input value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+237 670 000 000" style={inp} onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>{user?.id ? 'New Password' : 'Password *'}</label>
              <input type="password" required={!user?.id} value={form.password||''} onChange={e=>setForm({...form,password:e.target.value})} placeholder={user?.id?'Leave blank to keep':'••••••••'} style={inp} onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'} />
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Role *</label>
              <select required value={form.role} onChange={e=>setForm({...form,role:e.target.value})} style={{ ...inp, cursor:'pointer' }}>
                <option value="admin">Admin</option>
                <option value="manager">Branch Manager</option>
                <option value="client">Client / Member</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Branch</label>
              <select value={form.branchId||''} onChange={e=>setForm({...form,branchId:e.target.value})} style={{ ...inp, cursor:'pointer' }}>
                <option value="">-- No branch --</option>
                {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Status</label>
              <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} style={{ ...inp, cursor:'pointer' }}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div style={{ display:'flex', gap:'10px', marginTop:'24px' }}>
            <button type="submit" style={{ flex:1, background:'var(--navy)', color:'#fff', border:'none', borderRadius:'9px', padding:'12px', fontSize:'14px', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', cursor:'pointer' }}>
              <FontAwesomeIcon icon={faCheck} /> {user?.id ? 'Save Changes' : 'Create User'}
            </button>
            <button type="button" onClick={onClose} style={{ flex:1, background:'var(--surface)', color:'var(--text-secondary)', border:'1px solid var(--border)', borderRadius:'9px', padding:'12px', fontSize:'14px', fontWeight:600, cursor:'pointer' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Users() {
  const { users, branches, createUser, updateUser, deleteUser } = useBank();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleSave = (form) => {
    if (form.id) updateUser(form);
    else createUser(form);
    setModal(null);
  };

  const getBranchName = (branchId) => branches.find(b=>b.id===branchId)?.name || '—';

  return (
    <div style={{ padding:'32px', maxWidth:'1100px' }}>
      <PageHeader
        title="User Management"
        subtitle={`${users.length} users · ${users.filter(u=>u.role==='client').length} clients · ${users.filter(u=>u.role==='manager').length} managers`}
        action={
          <button onClick={()=>setModal('new')} style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--navy)', color:'#fff', padding:'11px 20px', borderRadius:'10px', fontSize:'14px', fontWeight:600, border:'none', cursor:'pointer' }}>
            <FontAwesomeIcon icon={faPlus} style={{ fontSize:'12px' }} /> New User
          </button>
        }
      />

      {/* Filters */}
      <div style={{ display:'flex', gap:'12px', marginBottom:'24px', flexWrap:'wrap' }}>
        <div style={{ position:'relative', flex:1, minWidth:'220px' }}>
          <FontAwesomeIcon icon={faSearch} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', fontSize:'13px', color:'var(--text-muted)' }} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or email…"
            style={{ width:'100%', padding:'10px 14px 10px 40px', border:'1.5px solid var(--border)', borderRadius:'9px', fontSize:'14px', background:'var(--surface)', outline:'none', color:'var(--text-primary)' }}
            onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'}
          />
        </div>
        <div style={{ display:'flex', gap:'6px' }}>
          {[['all','All'],['admin','Admins'],['manager','Managers'],['client','Clients']].map(([val,lab]) => (
            <button key={val} onClick={()=>setRoleFilter(val)} style={{ padding:'9px 14px', borderRadius:'8px', fontSize:'13px', fontWeight:500, background:roleFilter===val?'var(--navy)':'var(--surface)', color:roleFilter===val?'#fff':'var(--text-secondary)', border:roleFilter===val?'1px solid var(--navy)':'1px solid var(--border)', cursor:'pointer' }}>{lab}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ background:'var(--bg)' }}>
              {['User','Role','Branch','Phone','Status','Actions'].map(h => (
                <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:'11px', fontWeight:700, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'1px', borderBottom:'1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => {
              const rc = roleConfig[u.role] || roleConfig.client;
              return (
                <tr key={u.id} style={{ borderBottom:'1px solid var(--border)', transition:'background var(--transition)' }}
                  onMouseEnter={e=>e.currentTarget.style.background='var(--bg)'}
                  onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                >
                  <td style={{ padding:'14px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                      <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:rc.bg, border:`1px solid ${rc.color}30`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <span style={{ fontSize:'14px', fontWeight:700, color:rc.color }}>{u.name.charAt(0)}</span>
                      </div>
                      <div>
                        <div style={{ fontSize:'14px', fontWeight:600, color:'var(--text-primary)' }}>{u.name}</div>
                        <div style={{ fontSize:'12px', color:'var(--text-muted)', display:'flex', alignItems:'center', gap:'4px' }}>
                          <FontAwesomeIcon icon={faEnvelope} style={{ fontSize:'10px' }} /> {u.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:'14px 16px' }}>
                    <span style={{ display:'inline-flex', alignItems:'center', gap:'6px', fontSize:'12px', fontWeight:600, padding:'4px 10px', borderRadius:'20px', background:rc.bg, color:rc.color }}>
                      <FontAwesomeIcon icon={rc.icon} style={{ fontSize:'10px' }} /> {rc.label}
                    </span>
                  </td>
                  <td style={{ padding:'14px 16px', fontSize:'13px', color:'var(--text-secondary)' }}>{getBranchName(u.branchId)}</td>
                  <td style={{ padding:'14px 16px', fontSize:'13px', color:'var(--text-secondary)' }}>{u.phone || '—'}</td>
                  <td style={{ padding:'14px 16px' }}>
                    <span style={{ fontSize:'12px', fontWeight:600, padding:'3px 10px', borderRadius:'20px', background:u.status==='active'?'var(--success-bg)':'var(--danger-bg)', color:u.status==='active'?'var(--success)':'var(--danger)', textTransform:'capitalize' }}>{u.status}</span>
                  </td>
                  <td style={{ padding:'14px 16px' }}>
                    <div style={{ display:'flex', gap:'6px' }}>
                      <button onClick={()=>setModal(u)} style={{ padding:'6px 12px', background:'var(--info-bg)', border:'1px solid var(--info)', borderRadius:'6px', color:'var(--info)', fontSize:'12px', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:'5px' }}>
                        <FontAwesomeIcon icon={faEdit} style={{ fontSize:'10px' }} /> Edit
                      </button>
                      <button onClick={()=>setConfirmDelete(u)} style={{ padding:'6px 12px', background:'var(--danger-bg)', border:'1px solid var(--danger)', borderRadius:'6px', color:'var(--danger)', fontSize:'12px', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:'5px' }}>
                        <FontAwesomeIcon icon={faTrash} style={{ fontSize:'10px' }} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ padding:'40px', textAlign:'center', color:'var(--text-muted)' }}>No users found.</p>}
      </div>

      {modal && <UserModal user={modal==='new'?null:modal} onSave={handleSave} onClose={()=>setModal(null)} branches={branches} />}

      {confirmDelete && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
          <div style={{ background:'var(--surface)', borderRadius:'var(--radius-lg)', padding:'32px', maxWidth:'360px', width:'90%', boxShadow:'var(--shadow-lg)' }}>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'18px', color:'var(--text-primary)', marginBottom:'10px' }}>Delete User?</h3>
            <p style={{ fontSize:'14px', color:'var(--text-muted)', marginBottom:'24px', lineHeight:1.6 }}>Delete <strong>{confirmDelete.name}</strong>? This cannot be undone.</p>
            <div style={{ display:'flex', gap:'10px' }}>
              <button onClick={()=>{deleteUser(confirmDelete.id);setConfirmDelete(null);}} style={{ flex:1, padding:'11px', background:'var(--danger)', color:'#fff', border:'none', borderRadius:'8px', fontWeight:600, cursor:'pointer' }}>Delete</button>
              <button onClick={()=>setConfirmDelete(null)} style={{ flex:1, padding:'11px', background:'var(--surface)', color:'var(--text-secondary)', border:'1px solid var(--border)', borderRadius:'8px', fontWeight:600, cursor:'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
