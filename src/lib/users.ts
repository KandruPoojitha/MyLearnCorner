import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

export interface User {
  _id: ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

const COLLECTION = "users";

export function toPublicUser(user: User): PublicUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = await getDb();
  const user = await db
    .collection<User>(COLLECTION)
    .findOne({ email: email.toLowerCase().trim() });
  return user;
}

export async function findUserById(id: string): Promise<User | null> {
  const db = await getDb();
  const user = await db
    .collection<User>(COLLECTION)
    .findOne({ _id: new ObjectId(id) });
  return user;
}

export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<PublicUser> {
  const db = await getDb();
  const normalizedEmail = email.toLowerCase().trim();

  const existing = await findUserByEmail(normalizedEmail);
  if (existing) {
    throw new Error("EMAIL_EXISTS");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const now = new Date();

  const result = await db.collection<User>(COLLECTION).insertOne({
    _id: new ObjectId(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: now,
  });

  const user = await db
    .collection<User>(COLLECTION)
    .findOne({ _id: result.insertedId });

  if (!user) {
    throw new Error("CREATE_FAILED");
  }

  return toPublicUser(user);
}

export async function verifyPassword(
  user: User,
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash);
}

export async function ensureUserIndexes(): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).createIndex({ email: 1 }, { unique: true });
}
