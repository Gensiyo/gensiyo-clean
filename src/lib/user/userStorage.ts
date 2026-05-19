export interface User {
  id: string;  // i100001 or O100001
  email: string;
  name?: string;
  accountType: "individual" | "organizational";
  organizationName?: string;
  createdAt: string;
}

const STORAGE_KEY = "gensiyo_user";
const USERS_KEY = "gensiyo_users";
const COUNTER_KEY_INDIVIDUAL = "gensiyo_counter_i";
const COUNTER_KEY_ORGANIZATIONAL = "gensiyo_counter_O";

// Get next ID counter
function getNextId(accountType: "individual" | "organizational"): string {
  if (typeof window === "undefined") return "";
  
  const prefix = accountType === "individual" ? "i" : "O";
  const counterKey = accountType === "individual" ? COUNTER_KEY_INDIVIDUAL : COUNTER_KEY_ORGANIZATIONAL;
  
  // Get current counter (start from 100000)
  const currentCounter = localStorage.getItem(counterKey);
  let counter = currentCounter ? parseInt(currentCounter, 10) : 100000;
  
  counter++;
  
  // Save new counter
  localStorage.setItem(counterKey, counter.toString());
  
  return `${prefix}${counter}`;
}

// Get current user
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  
  try {
    const userJson = localStorage.getItem(STORAGE_KEY);
    if (!userJson) return null;
    return JSON.parse(userJson);
  } catch {
    return null;
  }
}

// Save current user
function saveCurrentUser(user: User | null) {
  if (typeof window === "undefined") return;
  
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// Get all users
function getAllUsers(): Record<string, { password: string; user: User }> {
  if (typeof window === "undefined") return {};
  
  try {
    const usersJson = localStorage.getItem(USERS_KEY);
    if (!usersJson) return {};
    return JSON.parse(usersJson);
  } catch {
    return {};
  }
}

// Save all users
function saveAllUsers(users: Record<string, { password: string; user: User }>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Register new user
export function register(data: {
  email: string;
  password: string;
  accountType: "individual" | "organizational";
  name?: string;
  organizationName?: string;
}): User | null {
  if (typeof window === "undefined") return null;
  
  const users = getAllUsers();
  
  // Check if user already exists
  if (users[data.email]) {
    return null;
  }
  
  // Generate new ID
  const id = getNextId(data.accountType);
  
  // Create new user
  const user: User = {
    id,
    email: data.email,
    name: data.name,
    accountType: data.accountType,
    organizationName: data.organizationName,
    createdAt: new Date().toISOString(),
  };
  
  // Save user
  users[data.email] = {
    password: data.password,
    user,
  };
  
  saveAllUsers(users);
  saveCurrentUser(user);
  
  return user;
}

// Login user
export function login(email: string, password: string): User | null {
  if (typeof window === "undefined") return null;
  
  const users = getAllUsers();
  const userRecord = users[email];
  
  if (!userRecord || userRecord.password !== password) {
    return null;
  }
  
  saveCurrentUser(userRecord.user);
  return userRecord.user;
}

// Logout user
export function logout() {
  saveCurrentUser(null);
}

// Legacy function (for compatibility)
export function loadUser(): User | null {
  return getCurrentUser();
}
