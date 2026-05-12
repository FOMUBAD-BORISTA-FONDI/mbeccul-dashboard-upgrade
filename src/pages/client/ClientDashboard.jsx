import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWallet, faArrowDown, faArrowUp, faArrowRightArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import TransactionItem from '../../components/TransactionItem';

export default function ClientDashboard() {
  const { user } = useAuth();
  const { accounts = [], transactions = [], branches = [] } = useBank();

  const myAccounts = accounts.filter(a => a.userId === user?.id);
  const myAccountIds = new Set(myAccounts.map(a => a.id));
  const myTxns  = transactions.filter(t => myAccountIds.has(t.accountId)).slice(0, 5);
  const totalBal = myAccounts.reduce((s, a) => s + a.balance, 0);
  const branch  = branches.find(b => b.id === user?.branchId);
  const myDeposits    = transactions.filter(t => myAccountIds.has(t.accountId) && t.type === 'deposit').reduce((s,t) => s+t.amount, 0);
  const myWithdrawals = transactions.filter(t => myAccountIds.has(t.accountId) && t.type === 'withdrawal').reduce((s,t) => s+t.amount, 0);
  const myTxnCount    = transactions.filter(t => myAccountIds.has(t.accountId)).length;

  const today = new Date().toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

  return (
    <div style={{ padding:'32px', maxWidth:'960px' }}>

      {/* Welcome */}
      <div style={{ marginBottom:'32px' }}>
        <p style={{ fontSize:'13px', color:'var(--text-muted)', marginBottom:'4px', textTransform:'uppercase', letterSpacing:'1px' }}>{today}</p>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'26px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>
          Welcome, <span style={{ color:'var(--navy)' }}>{user?.name}</span>
        </h1>
        <p style={{ fontSize:'14px', color:'var(--text-muted)', marginTop:'4px' }}>
          {branch ? branch.name : 'MBECCUL Member Portal'}
        </p>
      </div>

      {/* Total balance hero */}
      <div style={{ background:'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)', borderRadius:'var(--radius-lg)', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'180px', height:'180px', borderRadius:'50%', border:'1px solid rgba(201,168,76,0.1)', pointerEvents:'none' }} />
        <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.45)', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'8px' }}>Total Portfolio Balance</p>
        <p style={{ fontFamily:'var(--font-display)', fontSize:'42px', fontWeight:700, color:'#fff', margin:'0 0 20px', letterSpacing:'-1px' }}>
          {formatCurrency(totalBal)}
        </p>

        {myAccounts.length === 0 ? (
          <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.45)' }}>No accounts linked yet. Contact your branch manager.</p>
        ) : (
          <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
            {myAccounts.map(acc => (
              <Link key={acc.id} to="/client/accounts" style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'10px', padding:'10px 16px', display:'flex', gap:'12px', alignItems:'center' }}>
                <FontAwesomeIcon icon={faWallet} style={{ fontSize:'14px', color:'var(--gold)' }} />
                <div>
                  <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.5)', textTransform:'capitalize' }}>{acc.accountType}</div>
                  <div style={{ fontSize:'15px', fontWeight:700, color:'#fff' }}>{formatCurrency(acc.balance)}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px,1fr))', gap:'16px', marginBottom:'24px' }}>
        {[
          { label:'Total Deposits',    value: formatCurrency(myDeposits),    icon:faArrowDown,           color:'var(--success)' },
          { label:'Total Withdrawals', value: formatCurrency(myWithdrawals), icon:faArrowUp,             color:'var(--danger)' },
          { label:'All Transactions',  value: myTxnCount,                    icon:faArrowRightArrowLeft, color:'var(--info)' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-md)', padding:'20px', boxShadow:'var(--shadow-sm)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px' }}>
              <span style={{ fontSize:'12px', color:'var(--text-muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.5px' }}>{label}</span>
              <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:`${color}18`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <FontAwesomeIcon icon={icon} style={{ fontSize:'13px', color }} />
              </div>
            </div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:700, color:'var(--text-primary)' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Recent transactions */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 20px', borderBottom:'1px solid var(--border)' }}>
          <div>
            <h2 style={{ fontSize:'15px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>Recent Transactions</h2>
            <p style={{ fontSize:'12px', color:'var(--text-muted)', marginTop:'2px' }}>Last {myTxns.length} activities</p>
          </div>
          <Link to="/client/transactions" style={{ fontSize:'13px', fontWeight:600, color:'var(--navy)', display:'flex', alignItems:'center', gap:'5px' }}>
            View all <FontAwesomeIcon icon={faArrowRight} style={{ fontSize:'11px' }} />
          </Link>
        </div>
        {myTxns.length === 0
          ? <p style={{ padding:'32px', textAlign:'center', color:'var(--text-muted)' }}>No transactions yet.</p>
          : myTxns.map(tx => <TransactionItem key={tx.id} tx={tx} />)
        }
      </div>
    </div>
  );
}
