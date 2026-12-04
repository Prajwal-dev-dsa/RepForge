import bcrypt from 'bcrypt';
import env, { validateRequiredEnv } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import User from '../models/User.js';

const BCRYPT_ROUNDS = 12;

async function bootstrapAdmin() {
  try {
    validateRequiredEnv({ requireDb: true });

    const email = env.adminBootstrapEmail.trim().toLowerCase();
    const password = env.adminBootstrapPassword;
    const name = env.adminBootstrapName.trim() || 'RepForge Admin';

    if (!email || !password) {
      throw new Error(
        'ADMIN_BOOTSTRAP_EMAIL and ADMIN_BOOTSTRAP_PASSWORD must be set in your environment.'
      );
    }

    if (password.length < 8) {
      throw new Error('ADMIN_BOOTSTRAP_PASSWORD must be at least 8 characters long.');
    }

    await connectDatabase();

    const existing = await User.findOne({ email });
    if (existing) {
      console.error(
        `[seed:admin] Aborted: An account with email "${email}" already exists (role: ${existing.role}). Existing accounts are never overwritten or promoted.`
      );
      process.exitCode = 1;
      return;
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const adminUser = await User.create({
      name,
      email,
      passwordHash,
      role: 'admin',
      isActive: true,
    });

    console.log(
      `[seed:admin] Admin account created successfully for ${adminUser.email} (id: ${adminUser._id}).`
    );
  } catch (error) {
    console.error('[seed:admin] Failed:', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

bootstrapAdmin();
