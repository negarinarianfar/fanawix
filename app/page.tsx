import type { Metadata } from 'next';
import FanawixSite from '@/components/FanawixSite';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Page() {
  return <FanawixSite />;
}
