import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ResetForm } from '@/components/site/auth-form';
export const metadata: Metadata = { title: 'New password' };
export default function Page() { return <Suspense><ResetForm /></Suspense>; }
