import bcrypt from 'bcryptjs';
import { userRepo } from '@/lib/repositories/userRepo';

export const authService = {
  async signup(email: string, name: string, password: string) {
    const exists = await userRepo.findByEmail(email);
    if (exists) return { error: '이미 존재하는 이메일' as const };
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await userRepo.create({ email, name, passwordHash });
    return { user };
  },

  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) return { error: '존재하지 않는 계정' as const };
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return { error: '비밀번호 불일치' as const };
    return { user };
  },
};
