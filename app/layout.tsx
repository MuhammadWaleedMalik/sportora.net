import type { Metadata } from 'next';
import './style.css';

export const metadata: Metadata = {
  title: 'sportintel',
  icons: { icon: '/sportintel.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
