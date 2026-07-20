import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyAuthToken } from '@/lib/auth';

export async function requireAdmin() {
  const cookiesStore = await cookies();
  const authCookie = cookiesStore.get('portfolio-auth')?.value;
  const destination = '/dashboard/login';

  if (!authCookie) {
    redirect(destination);
  }

  const payload = verifyAuthToken(authCookie);
  if (!payload) {
    redirect(destination);
  }

  return payload;
}

export async function authenticateApi() {
  const cookiesStore = await cookies();
  const authCookie = cookiesStore.get('portfolio-auth')?.value;
  if (!authCookie) return null;
  return verifyAuthToken(authCookie);
}
