import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ForgotForm } from '@/components/site/auth-form';
export const metadata: Metadata = { title: 'Reset password' };
export default function Page() { return <Suspense><ForgotForm /></Suspense>; }
