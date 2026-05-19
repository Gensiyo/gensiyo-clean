import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

export interface StoredUser {
  id:           string;
  email:        string;
  name:         string;
  passwordHash: string;
  role:         "individual" | "org";
  createdAt:    string;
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
    email:        params.email.toLowerCase(),
    name:         params.name,
    passwordHash: hash,
    role:         params.role,
    createdAt:    new Date().toISOString(),
  };
  writeUsers([...users, user]);
  return user;
}
