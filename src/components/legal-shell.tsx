import type { ReactNode } from 'react';

export function LegalShell({ title, eyebrow, updated, children }: { title: string; eyebrow: string; updated: string; children: ReactNode }) {
  return <main className="legal-page">
    <header className="topbar"><a className="brand" href="/"><span className="brand-mark"><img src="/icons/monocial-mark.png" alt="" /></span><span>monocial</span></a><nav><a href="/">홈으로 돌아가기 <img className="icon-arrow" src="/icons/back.svg" alt="" /></a></nav></header>
    <section className="legal-hero"><div className="section-kicker">{eyebrow}</div><h1>{title}</h1><p>모노셜은 내용을 분명하게 안내하고, 이용자의 권리를 존중합니다.</p><small>시행일 {updated}</small></section>
    <article className="legal-content">{children}</article>
    <footer className="legal-footer"><a className="brand" href="/"><span className="brand-mark"><img src="/icons/monocial-mark.png" alt="" /></span><span>monocial</span></a><span>문의 <a href="mailto:dev.jcahn@gmail.com">dev.jcahn@gmail.com</a></span><nav><a href="/privacy">개인정보처리방침</a><a href="/terms">이용약관</a></nav><small>© 2026 MONOCIAL.</small></footer>
  </main>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="legal-section"><h2>{title}</h2>{children}</section>;
}
