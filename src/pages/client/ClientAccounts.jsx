import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWallet, faCalendar, faPhone } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../utils/formatters';

const typeColors = {
  savings: { color:'#1A5FAB', bg:'#EBF2FB' },
  current: { color:'#2D7D46', bg:'#EBF5EE' },
  fixed:   { color:'#B07D1A', bg:'#FDF3DC' },
};

export default function ClientAccounts() {
  const { user } = useAuth();
  const { accounts } = useBank();
  const myAccounts = accounts.filter(a => a.userId === user?.id);

  return (
    <div style={{ padding:'32px', maxWidth:'800px' }}>
      <div style={{ marginBottom:'28px' }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'26px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>My Accounts</h1>
        <p style={{ fontSize:'14px', color:'var(--text-muted)', marginTop:'4px' }}>{myAccounts.length} account{myAccounts.length!==1?'s':''} registered</p>
      </div>

      {myAccounts.length === 0 ? (
        <div style={{ textAlign:'center', padding:'60px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)' }}>
          <FontAwesomeIcon icon={faWallet} style={{ fontSize:'40px', color:'var(--text-muted)', marginBottom:'16px' }} />
          <p style={{ color:'var(--text-muted)' }}>No accounts found. Contact your branch to open one.</p>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
          {myAccounts.map(acc => {
            const tc = typeColors[acc.accountType] || typeColors.savings;
            return (
              <Link key={acc.id} to={`/accounts/${acc.id}`} style={{ display:'block', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', padding:'24px', boxShadow:'var(--shadow-sm)', transition:'all var(--transition)' }}
                onMouseEnter={e=>{e.currentTarget.style.boxShadow='var(--shadow-md)';e.currentTarget.style.transform='translateY(-2px)';}}
                onMouseLeave={e=>{e.currentTarget.style.boxShadow='var(--shadow-sm)';e.currentTarget.style.transform='translateY(0)';}}
              >
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' }}>
                  <div>
                    <p style={{ fontSize:'12px', color:'var(--text-muted)', margin:'0 0 4px', letterSpacing:'0.5px' }}>{acc.memberNumber}</p>
                    <h3 style={{ fontSize:'18px', fontWeight:700, color:'var(--text-primary)', margin:0, fontFamily:'var(--font-display)' }}>{acc.memberName}</h3>
                  </div>
                  <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                    <span style={{ fontSize:'12px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', background:tc.bg, color:tc.color, textTransform:'capitalize' }}>{acc.accountType}</span>
                    <span style={{ fontSize:'12px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', background:acc.status==='active'?'var(--success-bg)':'rgba(0,0,0,0.06)', color:acc.status==='active'?'var(--success)':'var(--text-muted)', textTransform:'capitalize' }}>{acc.status}</span>
                  </div>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
                  <div>
                    <p style={{ fontSize:'12px', color:'var(--text-muted)', margin:'0 0 4px', textTransform:'uppercase', letterSpacing:'1px' }}>Balance</p>
                    <p style={{ fontFamily:'var(--font-display)', fontSize:'32px', fontWeight:700, color:'var(--navy)', margin:0, letterSpacing:'-0.5px' }}>{formatCurrency(acc.balance)}</p>
                  </div>
                  <div style={{ textAlign:'right', fontSize:'13px', color:'var(--text-muted)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'5px', marginBottom:'4px' }}>
                      <FontAwesomeIcon icon={faCalendar} style={{ fontSize:'11px' }} /> Opened {formatDate(acc.createdAt)}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                      <FontAwesomeIcon icon={faPhone} style={{ fontSize:'11px' }} /> {acc.phone}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
