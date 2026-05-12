import { useState } from 'react';
import { useBank } from '../context/BankContext';
import PageHeader from '../components/PageHeader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCodeBranch, faPlus, faEdit, faTrash, faUsers, faPhone, faLocationDot, faXmark, faCheck } from '@fortawesome/free-solid-svg-icons';
import { formatDate } from '../utils/formatters';

function BranchModal({ branch, onSave, onClose, users }) {
  const managers = users.filter(u => u.role === 'manager' || u.role === 'admin');
  const [form, setForm] = useState({ name:'', location:'', phone:'', manager:'', status:'active', ...branch });

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:'8px', fontSize:'14px', background:'var(--bg)', outline:'none', color:'var(--text-primary)' };

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:'20px' }}>
      <div style={{ background:'var(--surface)', borderRadius:'var(--radius-lg)', padding:'32px', width:'100%', maxWidth:'480px', boxShadow:'var(--shadow-lg)', animation:'fadeUp 0.3s ease both' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>{branch?.id ? 'Edit Branch' : 'New Branch'}</h2>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', padding:'4px' }}><FontAwesomeIcon icon={faXmark} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          {[
            { label:'Branch Name', key:'name', placeholder:'Mbengwi Main Branch' },
            { label:'Location',    key:'location', placeholder:'Town Center, Mbengwi' },
            { label:'Phone',       key:'phone', placeholder:'+237 670 000 000' },
          ].map(({ label, key, placeholder }) => (
            <div key={key} style={{ marginBottom:'16px' }}>
              <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>{label}</label>
              <input required={key!=='phone'} value={form[key]||''} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={placeholder} style={inp}
                onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'}
              />
            </div>
          ))}
          <div style={{ marginBottom:'16px' }}>
            <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Branch Manager</label>
            <select value={form.manager||''} onChange={e=>setForm({...form,manager:e.target.value})} style={{ ...inp, cursor:'pointer' }}>
              <option value="">-- No manager assigned --</option>
              {managers.map(m => <option key={m.id} value={m.id}>{m.name} ({m.email})</option>)}
            </select>
          </div>
          <div style={{ marginBottom:'24px' }}>
            <label style={{ fontSize:'13px', fontWeight:600, color:'var(--text-secondary)', display:'block', marginBottom:'6px' }}>Status</label>
            <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} style={{ ...inp, cursor:'pointer' }}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div style={{ display:'flex', gap:'10px' }}>
            <button type="submit" style={{ flex:1, background:'var(--navy)', color:'#fff', border:'none', borderRadius:'9px', padding:'12px', fontSize:'14px', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', cursor:'pointer' }}>
              <FontAwesomeIcon icon={faCheck} /> {branch?.id ? 'Save Changes' : 'Create Branch'}
            </button>
            <button type="button" onClick={onClose} style={{ flex:1, background:'var(--surface)', color:'var(--text-secondary)', border:'1px solid var(--border)', borderRadius:'9px', padding:'12px', fontSize:'14px', fontWeight:600, cursor:'pointer' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Branches() {
  const { branches, accounts, users, transactions, createBranch, updateBranch, deleteBranch } = useBank();
  const [modal, setModal] = useState(null); // null | 'new' | branch object
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleSave = (form) => {
    if (form.id) updateBranch(form);
    else createBranch(form);
    setModal(null);
  };

  const handleDelete = (id) => {
    deleteBranch(id);
    setConfirmDelete(null);
  };

  const getBranchStats = (branchId) => ({
    accounts: accounts.filter(a => a.branchId === branchId).length,
    balance: accounts.filter(a => a.branchId === branchId).reduce((s,a)=>s+a.balance,0),
    txns: transactions.filter(t => t.branchId === branchId).length,
    manager: users.find(u => u.id === branches.find(b=>b.id===branchId)?.manager)?.name || 'Unassigned',
  });

  return (
    <div style={{ padding:'32px', maxWidth:'1100px' }}>
      <PageHeader
        title="Branch Management"
        subtitle={`${branches.length} branches · ${branches.filter(b=>b.status==='active').length} active`}
        action={
          <button onClick={()=>setModal('new')} style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'var(--navy)', color:'#fff', padding:'11px 20px', borderRadius:'10px', fontSize:'14px', fontWeight:600, border:'none', cursor:'pointer' }}>
            <FontAwesomeIcon icon={faPlus} style={{ fontSize:'12px' }} /> New Branch
          </button>
        }
      />

      <div className="stagger" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'20px' }}>
        {branches.map(branch => {
          const stats = getBranchStats(branch.id);
          return (
            <div key={branch.id} className="fade-up" style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', overflow:'hidden', boxShadow:'var(--shadow-sm)' }}>
              {/* Header */}
              <div style={{ background:'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)', padding:'20px 20px 16px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                    <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'rgba(201,168,76,0.2)', border:'1px solid rgba(201,168,76,0.3)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <FontAwesomeIcon icon={faCodeBranch} style={{ fontSize:'14px', color:'var(--gold)' }} />
                    </div>
                    <div>
                      <div style={{ fontSize:'15px', fontWeight:700, color:'#fff' }}>{branch.name}</div>
                      <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.45)', marginTop:'2px' }}>{branch.id}</div>
                    </div>
                  </div>
                  <span style={{ fontSize:'11px', fontWeight:600, padding:'3px 10px', borderRadius:'20px', background: branch.status==='active'?'var(--success-bg)':'rgba(0,0,0,0.2)', color: branch.status==='active'?'var(--success)':'rgba(255,255,255,0.4)', textTransform:'capitalize' }}>
                    {branch.status}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div style={{ padding:'16px 20px' }}>
                <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom:'16px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'var(--text-secondary)' }}>
                    <FontAwesomeIcon icon={faLocationDot} style={{ fontSize:'11px', color:'var(--text-muted)', width:'14px' }} />
                    {branch.location}
                  </div>
                  {branch.phone && (
                    <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'var(--text-secondary)' }}>
                      <FontAwesomeIcon icon={faPhone} style={{ fontSize:'11px', color:'var(--text-muted)', width:'14px' }} />
                      {branch.phone}
                    </div>
                  )}
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'var(--text-secondary)' }}>
                    <FontAwesomeIcon icon={faUsers} style={{ fontSize:'11px', color:'var(--text-muted)', width:'14px' }} />
                    Manager: <strong style={{ color:'var(--text-primary)' }}>{stats.manager}</strong>
                  </div>
                </div>

                {/* Stats row */}
                <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'8px', marginBottom:'16px' }}>
                  {[
                    { label:'Accounts', value:stats.accounts },
                    { label:'Transactions', value:stats.txns },
                    { label:'Since', value:formatDate(branch.createdAt).split(' ').slice(1).join(' ') },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ background:'var(--bg)', borderRadius:'8px', padding:'10px', textAlign:'center' }}>
                      <div style={{ fontSize:'16px', fontWeight:700, color:'var(--text-primary)', fontFamily:'var(--font-display)' }}>{value}</div>
                      <div style={{ fontSize:'10px', color:'var(--text-muted)', marginTop:'2px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display:'flex', gap:'8px' }}>
                  <button onClick={()=>setModal(branch)} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', padding:'9px', background:'var(--info-bg)', border:'1px solid var(--info)', borderRadius:'8px', color:'var(--info)', fontSize:'13px', fontWeight:600, cursor:'pointer' }}>
                    <FontAwesomeIcon icon={faEdit} style={{ fontSize:'11px' }} /> Edit
                  </button>
                  <button onClick={()=>setConfirmDelete(branch)} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', padding:'9px', background:'var(--danger-bg)', border:'1px solid var(--danger)', borderRadius:'8px', color:'var(--danger)', fontSize:'13px', fontWeight:600, cursor:'pointer' }}>
                    <FontAwesomeIcon icon={faTrash} style={{ fontSize:'11px' }} /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modal && <BranchModal branch={modal==='new'?null:modal} onSave={handleSave} onClose={()=>setModal(null)} users={users} />}

      {/* Confirm delete */}
      {confirmDelete && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 }}>
          <div style={{ background:'var(--surface)', borderRadius:'var(--radius-lg)', padding:'32px', maxWidth:'380px', width:'90%', boxShadow:'var(--shadow-lg)' }}>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'18px', color:'var(--text-primary)', marginBottom:'10px' }}>Delete Branch?</h3>
            <p style={{ fontSize:'14px', color:'var(--text-muted)', marginBottom:'24px', lineHeight:1.6 }}>
              Are you sure you want to delete <strong>{confirmDelete.name}</strong>? This cannot be undone.
            </p>
            <div style={{ display:'flex', gap:'10px' }}>
              <button onClick={()=>handleDelete(confirmDelete.id)} style={{ flex:1, padding:'11px', background:'var(--danger)', color:'#fff', border:'none', borderRadius:'8px', fontWeight:600, cursor:'pointer' }}>Delete</button>
              <button onClick={()=>setConfirmDelete(null)} style={{ flex:1, padding:'11px', background:'var(--surface)', color:'var(--text-secondary)', border:'1px solid var(--border)', borderRadius:'8px', fontWeight:600, cursor:'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
