import { createContext, useContext, useReducer, useEffect } from 'react';
import { loadState, saveState } from '../utils/storage';
import { seedData } from '../data/seed';

function getInitialState() {
  return loadState() || seedData;
}

function bankReducer(state, action) {
  switch (action.type) {

    case 'CREATE_BRANCH': {
      const num = state.branches.length + 1;
      const branch = { id:`BR${String(num).padStart(3,'0')}`, status:'active', createdAt: new Date().toISOString(), manager: null, ...action.payload };
      return { ...state, branches: [...state.branches, branch] };
    }
    case 'UPDATE_BRANCH': {
      const branches = state.branches.map(b => b.id === action.payload.id ? { ...b, ...action.payload } : b);
      return { ...state, branches };
    }
    case 'DELETE_BRANCH': {
      const branches = state.branches.filter(b => b.id !== action.payload);
      return { ...state, branches };
    }

    case 'CREATE_USER': {
      const num = state.users.length + 1;
      const user = { id:`USR${String(num).padStart(3,'0')}`, status:'active', createdAt: new Date().toISOString(), ...action.payload };
      return { ...state, users: [...state.users, user] };
    }
    case 'UPDATE_USER': {
      const users = state.users.map(u => u.id === action.payload.id ? { ...u, ...action.payload } : u);
      return { ...state, users };
    }
    case 'DELETE_USER': {
      const users = state.users.filter(u => u.id !== action.payload);
      return { ...state, users };
    }

    case 'CREATE_ACCOUNT': {
      const num = state.accounts.length + 1;
      const id  = `ACC${String(num).padStart(3,'0')}`;
      const newAccount = {
        id,
        memberNumber: `MBR-${String(num).padStart(3,'0')}`,
        balance: 0,
        status: 'active',
        createdAt: new Date().toISOString(),
        ...action.payload,
      };
      const txns = [...state.transactions];
      if (newAccount.initialDeposit > 0) {
        txns.unshift({ id:`TXN${Date.now()}`, accountId:id, type:'deposit', amount:newAccount.initialDeposit, description:'Opening deposit', date:new Date().toISOString(), balanceAfter:newAccount.initialDeposit, branchId:newAccount.branchId });
        newAccount.balance = newAccount.initialDeposit;
      }
      delete newAccount.initialDeposit;
      return { ...state, accounts:[...state.accounts, newAccount], transactions:txns };
    }
    case 'UPDATE_ACCOUNT': {
      const accounts = state.accounts.map(a => a.id === action.payload.id ? { ...a, ...action.payload } : a);
      return { ...state, accounts };
    }

    case 'DEPOSIT': {
      const { accountId, amount, description, branchId } = action.payload;
      const txn = { id:`TXN${Date.now()}`, accountId, type:'deposit', amount, description, date:new Date().toISOString(), balanceAfter:0, branchId };
      const accounts = state.accounts.map(acc => {
        if (acc.id !== accountId) return acc;
        const newBalance = acc.balance + amount;
        txn.balanceAfter = newBalance;
        return { ...acc, balance:newBalance, status:'active' };
      });
      return { ...state, accounts, transactions:[txn, ...state.transactions] };
    }
    case 'WITHDRAW': {
      const { accountId, amount, description, branchId } = action.payload;
      const account = state.accounts.find(a => a.id === accountId);
      if (!account || account.balance < amount) return state;
      const txn = { id:`TXN${Date.now()}`, accountId, type:'withdrawal', amount, description, date:new Date().toISOString(), balanceAfter:account.balance - amount, branchId };
      const accounts = state.accounts.map(a => a.id === accountId ? { ...a, balance:a.balance - amount } : a);
      return { ...state, accounts, transactions:[txn, ...state.transactions] };
    }
    case 'TRANSFER': {
      const { fromId, toId, amount, description, branchId } = action.payload;
      const from = state.accounts.find(a => a.id === fromId);
      const to   = state.accounts.find(a => a.id === toId);
      if (!from || !to || from.balance < amount) return state;
      const txn = { id:`TXN${Date.now()}`, accountId:fromId, type:'transfer', amount, description: description || `Transfer to ${to.memberName}`, date:new Date().toISOString(), balanceAfter:from.balance - amount, toAccountId:toId, branchId };
      const accounts = state.accounts.map(a => {
        if (a.id === fromId) return { ...a, balance:a.balance - amount };
        if (a.id === toId)   return { ...a, balance:a.balance + amount };
        return a;
      });
      return { ...state, accounts, transactions:[txn, ...state.transactions] };
    }

    case 'RESET_DATA': return seedData;
    default: throw new Error(`Unknown action: ${action.type}`);
  }
}

const BankContext = createContext(null);

export function BankProvider({ children }) {
  const [state, dispatch] = useReducer(bankReducer, null, getInitialState);
  useEffect(() => { saveState(state); }, [state]);

  // Branches
  const createBranch = p => dispatch({ type:'CREATE_BRANCH', payload:p });
  const updateBranch = p => dispatch({ type:'UPDATE_BRANCH', payload:p });
  const deleteBranch = id => dispatch({ type:'DELETE_BRANCH', payload:id });

  // Users
  const createUser = p => dispatch({ type:'CREATE_USER', payload:p });
  const updateUser = p => dispatch({ type:'UPDATE_USER', payload:p });
  const deleteUser = id => dispatch({ type:'DELETE_USER', payload:id });

  // Accounts
  const createAccount = p => dispatch({ type:'CREATE_ACCOUNT', payload:p });
  const updateAccount = p => dispatch({ type:'UPDATE_ACCOUNT', payload:p });
  const deposit       = p => dispatch({ type:'DEPOSIT',        payload:p });
  const withdraw      = p => dispatch({ type:'WITHDRAW',       payload:p });
  const transfer      = p => dispatch({ type:'TRANSFER',       payload:p });
  const resetData     = () => dispatch({ type:'RESET_DATA' });

  // Derived stats
  const totalBalance     = state.accounts.reduce((s,a) => s+a.balance, 0);
  const activeAccounts   = state.accounts.filter(a => a.status==='active').length;
  const totalDeposits    = state.transactions.filter(t => t.type==='deposit').reduce((s,t) => s+t.amount, 0);
  const totalWithdrawals = state.transactions.filter(t => t.type==='withdrawal').reduce((s,t) => s+t.amount, 0);

  return (
    <BankContext.Provider value={{
      branches:state.branches, accounts:state.accounts,
      transactions:state.transactions, users:state.users,
      createBranch, updateBranch, deleteBranch,
      createUser, updateUser, deleteUser,
      createAccount, updateAccount, deposit, withdraw, transfer, resetData,
      totalBalance, activeAccounts, totalDeposits, totalWithdrawals,
    }}>
      {children}
    </BankContext.Provider>
  );
}

export function useBank() {
  const ctx = useContext(BankContext);
  if (!ctx) throw new Error('useBank must be inside BankProvider');
  return ctx;
}
