import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const alt = '모노셜 — 일상을, 나답게 기록하다';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const mark = await readFile(path.join(process.cwd(), 'public/icons/monocial-mark.png'));
  const font = await readFile(path.join(process.cwd(), 'public/fonts/Pretendard-Regular.ttf'));
  const markSrc = `data:image/png;base64,${mark.toString('base64')}`;

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#f7f7f5', color: '#151515', padding: 72, alignItems: 'center', justifyContent: 'space-between', fontFamily: 'Pretendard, sans-serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 620, height: '100%', justifyContent: 'center' }}>
        <div style={{ display: 'flex', fontSize: 18, letterSpacing: 4, color: '#777', marginBottom: 36 }}>A LITTLE SPACE, JUST FOR YOU</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 68, lineHeight: 1.35, fontWeight: 600, letterSpacing: -4 }}>
          <span>오늘의 나를</span><span style={{ color: '#999' }}>조용히 남기다.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 24, lineHeight: 1.7, color: '#777', marginTop: 28 }}>기억하고 싶은 하루를 기록해요.</div>
      </div>
      <div style={{ display: 'flex', width: 315, height: 315, borderRadius: 24, background: '#fff', alignItems: 'center', justifyContent: 'center', boxShadow: '0 22px 60px rgba(0,0,0,.08)', transform: 'rotate(5deg)' }}>
        <img src={markSrc} width="245" height="125" style={{ objectFit: 'contain' }} />
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Pretendard', data: font, weight: 400, style: 'normal' }] },
  );
}
