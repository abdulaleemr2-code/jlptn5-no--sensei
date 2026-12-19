import fs from 'node:fs';
import path from 'node:path';
import { hashPassword, isHashedPassword } from './authCrypto.ts';

export interface StoredUserRecord {
  user_id: string;
  email: string;
  passwordHash?: string;
  /** Legacy field accepted strictly for automatic one-time migration and never persisted. */
  password?: string;
  /** Legacy field stripped during migration and never persisted. */
  token?: string;
  name: string;
  jlpt_level: string;
  progress_tracker: {
    mastered_kanji: string[];
    mastered_vocab: string[];
    completed_grammar: string[];
    dokkai_scores: Record<string, any>;
    listening_scores?: Record<string, any>;
    mock_test_history?: any[];
    srs_queue?: Record<string, any>;
  };
  streak_count: number;
  last_active_date: string;
  auth_provider: 'email' | 'google' | 'apple';
  created_at: string;
}

export type SafeUserRecord = Omit<StoredUserRecord, 'passwordHash' | 'password' | 'token'>;

/**
 * Repository interface designed so local JSON storage can be swapped
 * for Firebase Auth + Firestore (or PostgreSQL) without changing routes or UI code.
 */
export interface UserRepository {
  listAll(): StoredUserRecord[];
  findByEmail(email: string): StoredUserRecord | null;
  findById(userId: string): StoredUserRecord | null;
  create(user: StoredUserRecord): StoredUserRecord;
  update(userId: string, updater: (user: StoredUserRecord) => void): StoredUserRecord | null;
  toSafeUser(user: StoredUserRecord): SafeUserRecord;
}

export function sanitizeUserStreak(user: StoredUserRecord): boolean {
  const today = new Date().toISOString().split('T')[0];
  const createdDateStr = user.created_at ? user.created_at.split('T')[0] : (user.last_active_date || today);
  const createdDate = new Date(createdDateStr);
  const currDate = new Date(today);
  const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
  const maxStreak = Math.max(1, accountAgeDays + 1);

  if (typeof user.streak_count !== 'number' || user.streak_count < 1) {
    user.streak_count = 1;
    return true;
  }
  if (user.streak_count > maxStreak) {
    user.streak_count = maxStreak;
    return true;
  }
  return false;
}

export function updateDailyStreak(user: StoredUserRecord): boolean {
  const today = new Date().toISOString().split('T')[0];
  const createdDateStr = user.created_at ? user.created_at.split('T')[0] : today;
  const createdDate = new Date(createdDateStr);
  const currDate = new Date(today);
  const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
  const maxPossibleStreak = Math.max(1, accountAgeDays + 1);

  let updated = sanitizeUserStreak(user);

  if (!user.last_active_date) {
    user.last_active_date = today;
    user.streak_count = 1;
    return true;
  }

  if (user.last_active_date === today) {
    return updated;
  }

  const lastDate = new Date(user.last_active_date);
  const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

  if (diffDays === 1) {
    user.streak_count = Math.min((user.streak_count || 1) + 1, maxPossibleStreak);
    updated = true;
  } else if (diffDays > 1) {
    user.streak_count = 1;
    updated = true;
  }

  user.last_active_date = today;
  return true;
}

export class JsonFileUserRepository implements UserRepository {
  private readonly dataDir: string;
  private readonly usersFile: string;

  constructor(baseDir: string) {
    const resolvedBase = path.resolve(baseDir);
    const resolvedFile = path.resolve(resolvedBase, 'users.json');
    if (!resolvedFile.startsWith(resolvedBase + path.sep)) {
      throw new Error('Invalid user repository storage path');
    }
    this.dataDir = resolvedBase;
    this.usersFile = resolvedFile;
  }

  private ensureSeedFile(): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.usersFile)) {
      const today = new Date().toISOString().split('T')[0];
      const seed: StoredUserRecord[] = [
        {
          user_id: 'usr_n5_8f3d1e9',
          email: 'learner@jlptn5.app',
          passwordHash: hashPassword('password123'),
          name: 'Kenji Tanaka',
          jlpt_level: 'N5',
          progress_tracker: {
            mastered_kanji: ['k_n5_001', 'k_n5_015', 'k_n5_023'],
            mastered_vocab: ['v_n5_001', 'v_n5_011', 'v_n5_021'],
            completed_grammar: ['g_n5_001', 'g_n5_003'],
            dokkai_scores: {
              d_n5_001: { score: 2, total: 2, date: today },
            },
          },
          streak_count: 1,
          last_active_date: today,
          auth_provider: 'email',
          created_at: new Date().toISOString(),
        },
      ];
      fs.writeFileSync(this.usersFile, JSON.stringify(seed, null, 2), 'utf-8');
    }
  }

  private save(users: StoredUserRecord[]): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
    const cleanUsers = users.map((u) => {
      const copy: StoredUserRecord = { ...u };
      delete copy.password;
      delete copy.token;
      return copy;
    });
    fs.writeFileSync(this.usersFile, JSON.stringify(cleanUsers, null, 2), 'utf-8');
  }

  private migrateLegacyRecords(users: StoredUserRecord[]): boolean {
    let needsSave = false;
    for (const u of users) {
      // Hash legacy plaintext passwords in place
      if (typeof u.password === 'string') {
        if (u.password.length > 0 && !u.passwordHash) {
          u.passwordHash = isHashedPassword(u.password)
            ? u.password
            : hashPassword(u.password);
        }
        delete u.password;
        needsSave = true;
      }

      // Remove legacy static session tokens from persisted user records
      if ('token' in u) {
        delete u.token;
        needsSave = true;
      }

      if (sanitizeUserStreak(u)) {
        needsSave = true;
      }
    }
    return needsSave;
  }

  listAll(): StoredUserRecord[] {
    this.ensureSeedFile();
    try {
      const raw = fs.readFileSync(this.usersFile, 'utf-8');
      const parsed = JSON.parse(raw);
      const users: StoredUserRecord[] = Array.isArray(parsed) ? parsed : [];
      if (this.migrateLegacyRecords(users)) {
        this.save(users);
      }
      return users;
    } catch (err) {
      console.error('Failed to read users file:', err);
      return [];
    }
  }

  findByEmail(email: string): StoredUserRecord | null {
    const target = email.trim().toLowerCase();
    return this.listAll().find((u) => u.email.toLowerCase() === target) ?? null;
  }

  findById(userId: string): StoredUserRecord | null {
    return this.listAll().find((u) => u.user_id === userId) ?? null;
  }

  create(user: StoredUserRecord): StoredUserRecord {
    const users = this.listAll();
    const record: StoredUserRecord = { ...user };
    delete record.password;
    delete record.token;
    users.push(record);
    this.save(users);
    return record;
  }

  update(userId: string, updater: (user: StoredUserRecord) => void): StoredUserRecord | null {
    const users = this.listAll();
    const user = users.find((u) => u.user_id === userId);
    if (!user) return null;
    updater(user);
    this.save(users);
    return user;
  }

  toSafeUser(user: StoredUserRecord): SafeUserRecord {
    const { passwordHash: _ph, password: _pw, token: _tok, ...safe } = user;
    return safe;
  }
}
