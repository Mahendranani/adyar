"use client";

// Keys for localStorage
const DB_KEY = "templeDB";

// Initial seed data format
const initialDB = {
  donations: [],
  expenses: [],
  sponsors: [],
  committeeMembers: []
};

// Initialize DB if empty
export const initDB = () => {
  if (typeof window === "undefined") return;
  
  if (!localStorage.getItem(DB_KEY)) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialDB));
  }
};

// Get the full DB object
export const getFullDB = () => {
  if (typeof window === "undefined") return initialDB;
  
  const data = localStorage.getItem(DB_KEY);
  return data ? JSON.parse(data) : initialDB;
};

// Get specific collection
export const getCollection = (collectionName) => {
  const db = getFullDB();
  return db[collectionName] || [];
};

// Add item to a collection
export const addItem = (collectionName, item) => {
  if (typeof window === "undefined") return;
  
  const db = getFullDB();
  if (!db[collectionName]) db[collectionName] = [];
  
  // Create unique ID and timestamp
  const newItem = {
    ...item,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
    createdAt: new Date().toISOString()
  };
  
  db[collectionName].push(newItem);
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  
  return newItem;
};

// Update an item in a collection
export const updateItem = (collectionName, id, updatedData) => {
  if (typeof window === "undefined") return;
  
  const db = getFullDB();
  if (!db[collectionName]) return null;
  
  const index = db[collectionName].findIndex(item => item.id === id);
  if (index !== -1) {
    db[collectionName][index] = { ...db[collectionName][index], ...updatedData };
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db[collectionName][index];
  }
  return null;
};

// Delete an item from a collection
export const deleteItem = (collectionName, id) => {
  if (typeof window === "undefined") return;
  
  const db = getFullDB();
  if (!db[collectionName]) return false;
  
  const initialLength = db[collectionName].length;
  db[collectionName] = db[collectionName].filter(item => item.id !== id);
  
  if (db[collectionName].length !== initialLength) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return true;
  }
  return false;
};

// Custom functions for metrics
export const getDashboardMetrics = () => {
  const db = getFullDB();
  
  const totalDonations = db.donations.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const totalExpenditure = db.expenses.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const remainingBalance = totalDonations - totalExpenditure;
  
  // Calculate this month's stats
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Last Month Stats
  const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = lastMonthDate.getMonth();
  const lastYear = lastMonthDate.getFullYear();

  const isInMonth = (dateString, m, y) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    return date.getMonth() === m && date.getFullYear() === y;
  };
  
  const thisMonthDonations = db.donations
    .filter(d => isInMonth(d.date || d.createdAt, currentMonth, currentYear))
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
    
  const lastMonthDonations = db.donations
    .filter(d => isInMonth(d.date || d.createdAt, lastMonth, lastYear))
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  const thisMonthExpenses = db.expenses
    .filter(e => isInMonth(e.date || e.createdAt, currentMonth, currentYear))
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  const lastMonthExpenses = db.expenses
    .filter(e => isInMonth(e.date || e.createdAt, lastMonth, lastYear))
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
    
  const monthlySavings = thisMonthDonations - thisMonthExpenses;
  const lastMonthSavings = lastMonthDonations - lastMonthExpenses;
  
  return {
    totalDonations,
    totalExpenditure,
    remainingBalance,
    thisMonthDonations,
    thisMonthExpenses,
    monthlySavings,
    lastMonthDonations,
    lastMonthExpenses,
    lastMonthSavings
  };
};
