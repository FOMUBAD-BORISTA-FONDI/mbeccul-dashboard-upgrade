export const seedData = {
  branches: [
    { id:'BR001', name:'Mbengwi Main Branch',  location:'Mbengwi Town Center',   phone:'+237 670 100 001', manager:'USR002', status:'active', createdAt:'2020-01-10T08:00:00Z' },
    { id:'BR002', name:'Bamenda Branch',        location:'Commercial Avenue, Bamenda', phone:'+237 670 100 002', manager:'USR003', status:'active', createdAt:'2021-03-15T08:00:00Z' },
    { id:'BR003', name:'Yaoundé Branch',        location:'Bastos, Yaoundé',       phone:'+237 670 100 003', manager:null,     status:'active', createdAt:'2023-06-01T08:00:00Z' },
  ],

  users: [
    { id:'USR001', name:'Super Admin',       email:'admin@localhost.ac',    password:'react123', role:'admin',   branchId:null,  phone:'+237 699 000 001', status:'active', createdAt:'2020-01-01T00:00:00Z' },
    { id:'USR002', name:'Alice Fomben',      email:'alice@mbeccul.cm',      password:'manager1', role:'manager', branchId:'BR001', phone:'+237 670 200 001', status:'active', createdAt:'2020-01-10T00:00:00Z' },
    { id:'USR003', name:'Boris Nkwenti',     email:'boris@mbeccul.cm',      password:'manager2', role:'manager', branchId:'BR002', phone:'+237 670 200 002', status:'active', createdAt:'2021-03-15T00:00:00Z' },
    { id:'USR004', name:'Emmanuel Tabi',     email:'etabi@mbeccul.cm',      password:'client1',  role:'client',  branchId:'BR001', phone:'+237 670 000 001', status:'active', createdAt:'2024-01-15T00:00:00Z' },
    { id:'USR005', name:'Grace Nkeng',       email:'gnkeng@mbeccul.cm',     password:'client2',  role:'client',  branchId:'BR001', phone:'+237 680 000 002', status:'active', createdAt:'2024-02-10T00:00:00Z' },
    { id:'USR006', name:'Peter Mbah',        email:'pmbah@mbeccul.cm',      password:'client3',  role:'client',  branchId:'BR002', phone:'+237 655 000 003', status:'active', createdAt:'2024-03-01T00:00:00Z' },
    { id:'USR007', name:'Mary Fon',          email:'mfon@mbeccul.cm',       password:'client4',  role:'client',  branchId:'BR002', phone:'+237 699 000 004', status:'active', createdAt:'2024-03-20T00:00:00Z' },
    { id:'USR008', name:'Samuel Che',        email:'sche@mbeccul.cm',       password:'client5',  role:'client',  branchId:'BR003', phone:'+237 677 000 005', status:'active', createdAt:'2023-11-05T00:00:00Z' },
    { id:'USR009', name:'Beatrice Ndong',    email:'bndong@mbeccul.cm',     password:'client6',  role:'client',  branchId:'BR003', phone:'+237 651 000 006', status:'active', createdAt:'2024-04-01T00:00:00Z' },
  ],

  accounts: [
    { id:'ACC001', userId:'USR004', memberName:'Emmanuel Tabi',  memberNumber:'MBR-001', accountType:'savings', balance:450000,  branchId:'BR001', status:'active',  createdAt:'2024-01-15T08:00:00Z', phone:'+237 670 000 001', email:'etabi@mbeccul.cm' },
    { id:'ACC002', userId:'USR005', memberName:'Grace Nkeng',    memberNumber:'MBR-002', accountType:'current', balance:1200000, branchId:'BR001', status:'active',  createdAt:'2024-02-10T09:30:00Z', phone:'+237 680 000 002', email:'gnkeng@mbeccul.cm' },
    { id:'ACC003', userId:'USR006', memberName:'Peter Mbah',     memberNumber:'MBR-003', accountType:'savings', balance:85000,   branchId:'BR002', status:'active',  createdAt:'2024-03-01T10:00:00Z', phone:'+237 655 000 003', email:'pmbah@mbeccul.cm' },
    { id:'ACC004', userId:'USR007', memberName:'Mary Fon',       memberNumber:'MBR-004', accountType:'fixed',   balance:3000000, branchId:'BR002', status:'active',  createdAt:'2024-03-20T11:15:00Z', phone:'+237 699 000 004', email:'mfon@mbeccul.cm' },
    { id:'ACC005', userId:'USR008', memberName:'Samuel Che',     memberNumber:'MBR-005', accountType:'savings', balance:0,       branchId:'BR003', status:'dormant', createdAt:'2023-11-05T08:45:00Z', phone:'+237 677 000 005', email:'sche@mbeccul.cm' },
    { id:'ACC006', userId:'USR009', memberName:'Beatrice Ndong', memberNumber:'MBR-006', accountType:'current', balance:675000,  branchId:'BR003', status:'active',  createdAt:'2024-04-01T07:30:00Z', phone:'+237 651 000 006', email:'bndong@mbeccul.cm' },
  ],

  transactions: [
    { id:'TXN001', accountId:'ACC001', type:'deposit',    amount:200000, description:'Monthly savings',      date:'2024-04-01T09:00:00Z', balanceAfter:450000,  branchId:'BR001' },
    { id:'TXN002', accountId:'ACC002', type:'withdrawal', amount:50000,  description:'ATM Withdrawal',       date:'2024-04-02T10:30:00Z', balanceAfter:1200000, branchId:'BR001' },
    { id:'TXN003', accountId:'ACC003', type:'deposit',    amount:30000,  description:'Member contribution',  date:'2024-04-03T08:15:00Z', balanceAfter:85000,   branchId:'BR002' },
    { id:'TXN004', accountId:'ACC001', type:'transfer',   amount:100000, description:'Transfer to MBR-002',  date:'2024-04-04T14:00:00Z', balanceAfter:350000,  branchId:'BR001' },
    { id:'TXN005', accountId:'ACC004', type:'deposit',    amount:500000, description:'Fixed deposit top-up', date:'2024-04-05T11:00:00Z', balanceAfter:3000000, branchId:'BR002' },
    { id:'TXN006', accountId:'ACC002', type:'deposit',    amount:300000, description:'Salary credit',        date:'2024-04-06T09:00:00Z', balanceAfter:1500000, branchId:'BR001' },
    { id:'TXN007', accountId:'ACC006', type:'deposit',    amount:675000, description:'Opening deposit',      date:'2024-04-07T07:30:00Z', balanceAfter:675000,  branchId:'BR003' },
  ],
};
