import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

export interface StoredUser {
  id:           string;
  gensiyoId:    string;  // i1234567 or o1234567
  email:        string;
  name:         string;
  passwordHash: string;
  role:         "individual" | "org";
  createdAt:    string;
}

function generateGensiyoId(email: string, role: "individual" | "org"): string {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = ((hash << 5) - hash) + email.charCodeAt(i);
    hash |= 0;
  }
  const num = Math.abs(hash) % 9000000 + 1000000;
  return role === "individual" ? `i${num}` : `o${num}`;
}

const DB_PATH = path.join(process.cwd(), ".dev-users.json");

function readUsers(): StoredUser[] {
  try {
    if (!fs.existsSync(DB_PATH)) return [];
    const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    console.log("[userStore] readUsers — count:", data.length);
    return data;
  } catch (e) {
    console.log("[userStore] readUsers error:", e);
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2), "utf-8");
  console.log("[userStore] writeUsers — saved", users.length, "users to", DB_PATH);
}

export async function getUserByEmail(email: string): Promise<StoredUser | null> {
  const users = readUsers();
  const found = users.find((u) => u.email === email) ?? null;
  console.log("[userStore] getUserByEmail", email, "->", found ? "FOUND" : "NOT FOUND");
  return found;
}

export async function getUserById(id: string): Promise<StoredUser | null> {
  const users = readUsers();
  return users.find((u) => u.id === id) ?? null;
}

export async function createUser(params: {
  email:    string;
  password: string;
  name:     string;
  role:     "individual" | "org";
}): Promise<StoredUser> {
  const users = readUsers();
  if (users.find((u) => u.email === params.email)) {
    throw new Error("EMAIL_EXISTS");
  }
  const hash = await bcrypt.hash(params.password, 12);
  const user: StoredUser = {
    id:           crypto.randomUUID(),
    gensiyoId:    generateGensiyoId(params.email.toLowerCase(), params.role),
    email:        params.email.toLowerCase(),
    name:         params.name,
    passwordHash: hash,
    role:         params.role,
    createdAt:    new Date().toISOString(),
  };
  writeUsers([...users, user]);
  return user;
}
