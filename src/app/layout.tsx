import type { Metadata } from 'next';

import '../styles/layers.scss';
import '../styles/reset.scss';
import '../styles/theme.scss';

export const metadata: Metadata = {
  title: 'CSS @layer statement semicolon repro',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
