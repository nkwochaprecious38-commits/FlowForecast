import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SignupForm } from '@/components/site/auth-form';
export const metadata: Metadata = { title: 'Get Started' };
export default function Page() { return <Suspense><SignupForm /></Suspense>; }
