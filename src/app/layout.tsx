import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'monocial — 일상을, 나답게 기록하다',
  description: '사진과 글로 오늘을 남기는 조용한 소셜, 모노셜.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://monocial.app'),
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: 'monocial',
    title: 'monocial — 일상을, 나답게 기록하다',
    description: '사진과 글로 오늘을 남기는 조용한 소셜, 모노셜.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: '모노셜 — 일상을, 나답게 기록하다' }],
  },
  twitter: { card: 'summary_large_image', title: 'monocial — 일상을, 나답게 기록하다', description: '사진과 글로 오늘을 남기는 조용한 소셜, 모노셜.', images: ['/opengraph-image'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
