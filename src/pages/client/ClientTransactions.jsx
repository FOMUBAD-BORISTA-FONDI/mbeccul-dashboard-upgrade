import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import TransactionItem from '../../components/TransactionItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

export default function ClientTransactions() {
  const { user } = useAuth();
  const { accounts, transactions } = useBank();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const myAccountIds = new Set(accounts.filter(a => a.userId === user?.id).map(a => a.id));
  const myTxns = transactions.filter(t => {
    if (!myAccountIds.has(t.accountId)) return false;
    const matchType = typeFilter === 'all' || t.type === typeFilter;
    const matchSearch = t.description?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div style={{ padding:'32px', maxWidth:'800px' }}>
      <div style={{ marginBottom:'28px' }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:'26px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>Transaction History</h1>
        <p style={{ fontSize:'14px', color:'var(--text-muted)', marginTop:'4px' }}>{myTxns.length} transactions across all your accounts</p>
      </div>

      <div style={{ display:'flex', gap:'12px', marginBottom:'20px', flexWrap:'wrap' }}>
        <div style={{ position:'relative', flex:1, minWidth:'200px' }}>
          <FontAwesomeIcon icon={faSearch} style={{ position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)', fontSize:'13px', color:'var(--text-muted)' }} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions…"
            style={{ width:'100%', padding:'10px 14px 10px 40px', border:'1.5px solid var(--border)', borderRadius:'9px', fontSize:'14px', background:'var(--surface)', outline:'none', color:'var(--text-primary)' }}
            onFocus={e=>e.target.style.borderColor='var(--navy)'} onBlur={e=>e.target.style.borderColor='var(--border)'}
          />
        </div>
        <div style={{ display:'flex', gap:'6px' }}>
          {[['all','All'],['deposit','Deposits'],['withdrawal','Withdrawals'],['transfer','Transfers']].map(([val,lab]) => (
            <button key={val} onClick={()=>setTypeFilter(val)} style={{ padding:'9px 14px', borderRadius:'8px', fontSize:'13px', fontWeight:500, background:typeFilter===val?'var(--navy)':'var(--surface)', color:typeFilter===val?'#fff':'var(--text-secondary)', border:typeFilter===val?'1px solid var(--navy)':'1px solid var(--border)', cursor:'pointer' }}>{lab}</button>
          ))}
        </div>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow-sm)', overflow:'hidden' }}>
        {myTxns.length === 0
          ? <p style={{ padding:'40px', textAlign:'center', color:'var(--text-muted)' }}>No transactions found.</p>
          : myTxns.map(tx => <TransactionItem key={tx.id} tx={tx} />)
        }
      </div>
    </div>
  );
}
