import React, { createContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { 
  collection, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, setDoc
} from 'firebase/firestore';
import { useAuth } from './AuthContext';

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const { currentUser } = useAuth();
  
  // Data State
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [budget, setBudget] = useState(20000);
  const [loading, setLoading] = useState(true);

  // UI State (Global Modal)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // --- 1. REAL-TIME SYNC ---
  useEffect(() => {
    if (!currentUser) {
      setTransactions([]);
      setAccounts([]);
      setLoading(false);
      return;
    }

    const uid = currentUser.uid;

    const qTransactions = query(collection(db, 'users', uid, 'transactions'));
    const unsubTrans = onSnapshot(qTransactions, (snapshot) => {
      const transList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      transList.sort((a, b) => new Date(b.date) - new Date(a.date)); 
      setTransactions(transList);
    });

    const qAccounts = query(collection(db, 'users', uid, 'accounts'));
    const unsubAccounts = onSnapshot(qAccounts, (snapshot) => {
      const accList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAccounts(accList);
      
      if (accList.length === 0 && !snapshot.metadata.hasPendingWrites) {
        addDoc(collection(db, 'users', uid, 'accounts'), { 
          name: 'Cash', type: 'cash', balance: 0, color: 'bg-green-500' 
        });
      }
    });

    const userDocRef = doc(db, 'users', uid);
    const unsubUser = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists() && docSnap.data().budget) {
        setBudget(docSnap.data().budget);
      } else {
        setDoc(userDocRef, { budget: 20000 }, { merge: true });
      }
    });

    setLoading(false);

    return () => { unsubTrans(); unsubAccounts(); unsubUser(); };
  }, [currentUser]);

  // --- 2. ACTIONS ---
  const openModal = (transaction = null) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(false);
  };

  const addTransaction = async (transaction) => {
    if (!currentUser) return;
    const { id, ...data } = transaction; 
    await addDoc(collection(db, 'users', currentUser.uid, 'transactions'), data);
  };

  const deleteTransaction = async (id) => {
    if (!currentUser) return;
    await deleteDoc(doc(db, 'users', currentUser.uid, 'transactions', id));
  };

  const editTransaction = async (updatedTransaction) => {
    if (!currentUser) return;
    const { id, ...data } = updatedTransaction;
    await updateDoc(doc(db, 'users', currentUser.uid, 'transactions', id), data);
  };

  const setBudgetAmount = async (amount) => {
    if (!currentUser) return;
    await setDoc(doc(db, 'users', currentUser.uid), { budget: amount }, { merge: true });
  };

  const addAccount = async (account) => {
    if (!currentUser) return;
    const { id, ...data } = account; 
    await addDoc(collection(db, 'users', currentUser.uid, 'accounts'), data);
  };

  const deleteAccount = async (id) => {
    if (!currentUser) return;
    await deleteDoc(doc(db, 'users', currentUser.uid, 'accounts', id));
  };

  const editAccount = async (account) => {
    if (!currentUser) return;
    const { id, ...data } = account;
    await updateDoc(doc(db, 'users', currentUser.uid, 'accounts', id), data);
  };

  return (
    <GlobalContext.Provider value={{
      transactions, budget, accounts, loading,
      // Actions
      addTransaction, deleteTransaction, editTransaction,
      setBudget: setBudgetAmount, addAccount, deleteAccount, editAccount,
      // UI State
      isModalOpen, editingTransaction, openModal, closeModal
    }}>
      {children}
    </GlobalContext.Provider>
  );
};