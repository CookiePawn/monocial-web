import type { Metadata } from 'next';
import { LegalSection, LegalShell } from '@/components/legal-shell';

export const metadata: Metadata = {
  title: '이용약관 | monocial',
  description: '모노셜 서비스 이용 조건과 이용자 권리를 안내합니다.',
};

export default function TermsPage() {
  return <LegalShell title="이용약관" eyebrow="TERMS OF SERVICE" updated="2026년 12월 23일">
    <p className="legal-lead">이 약관은 모노셜이 제공하는 모바일 앱과 웹사이트의 이용 조건, 이용자와 운영자 간의 기본적인 권리와 책임을 안내합니다.</p>
    <LegalSection title="1. 목적과 용어">
      <p>“서비스”는 모노셜 앱과 관련 웹사이트에서 제공하는 프로필, 사진·글 게시, 피드, 댓글, 팔로우 및 관련 기능을 말합니다. “이용자”는 이 약관에 따라 서비스를 이용하는 사람을 말합니다.</p>
    </LegalSection>
    <LegalSection title="2. 약관의 효력과 변경">
      <p>이용자는 서비스에 가입하거나 이용함으로써 약관을 확인할 수 있습니다. 운영자는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 변경 내용과 시행일을 서비스 안에서 사전에 안내합니다. 이용자에게 중요한 변경은 합리적인 기간을 두고 알립니다.</p>
    </LegalSection>
    <LegalSection title="3. 계정과 이용자 정보">
      <p>이용자는 본인이 관리하는 계정을 사용하고, 프로필과 게시물에 관한 권한을 안전하게 관리해야 합니다. 계정 도용이나 서비스 장애가 의심되면 문의 이메일로 알려 주세요.</p>
    </LegalSection>
    <LegalSection title="4. 게시물과 이용 권한">
      <p>이용자가 게시한 사진과 글의 권리는 원칙적으로 해당 이용자에게 있습니다. 이용자는 선택한 공개 범위에 따라 게시물이 표시되는 것에 동의하며, 운영자는 피드 제공과 이용자 설정에 따른 표시를 위해 필요한 범위에서 게시물을 처리합니다.</p>
      <p>댓글 추천 기능은 Cloudflare Workers AI를 이용할 수 있으며, 이용자가 입력한 문구를 바탕으로 제안 문장을 생성합니다. 생성 결과는 자동으로 게시되지 않으며, 이용자는 결과를 검토하고 직접 사용할지 결정합니다.
      </p>
      <p>이용자는 자신이 게시하는 콘텐츠에 필요한 권리를 보유해야 합니다. 타인의 권리를 침해하거나 불법 콘텐츠, 개인정보 무단 공개, 괴롭힘, 스팸 또는 서비스 운영을 방해하는 콘텐츠를 게시해서는 안 됩니다.</p>
    </LegalSection>
    <LegalSection title="5. 개인정보와 공개 범위">
      <p>개인정보 처리에 관한 내용은 <a href="/privacy">개인정보처리방침</a>을 따릅니다. 이용자는 게시물과 프로필의 공개 범위를 확인하고 관리해야 합니다. 화면에 보이는 기능과 공개 범위는 앱 버전에 따라 달라질 수 있습니다.</p>
    </LegalSection>
    <LegalSection title="6. 광고">
      <p>모노셜은 Google AdMob을 통해 앱 내 광고를 제공할 예정입니다. 광고 표시 방식, 맞춤형 광고 여부 및 이용자가 선택할 수 있는 설정은 광고 도입 시 개인정보처리방침과 앱 내 안내를 통해 알립니다. 광고는 Google의 정책과 관련 법령에 따라 제공됩니다.</p>
    </LegalSection>
    <LegalSection title="7. 서비스 변경과 중단">
      <p>운영자는 기능 개선, 보안, 장애 대응, 법적 의무 또는 운영상 필요에 따라 서비스의 일부를 변경하거나 중단할 수 있습니다. 이용자에게 중대한 영향이 있는 변경은 가능한 범위에서 사전에 안내합니다.</p>
    </LegalSection>
    <LegalSection title="8. 책임과 문의">
      <p>이용자는 본인의 행위와 게시물에 책임을 집니다. 운영자는 관련 법령과 이 약관에 따라 서비스를 관리하며, 법령상 제한할 수 없는 이용자의 권리를 제한하지 않습니다.</p>
      <p>약관 문의는 <a href="mailto:dev.jcahn@gmail.com">dev.jcahn@gmail.com</a>으로 보내 주세요.</p>
    </LegalSection>
    <p className="legal-note">이 약관은 서비스 개시 전 운영 주체의 법적 명칭과 서비스 운영 범위를 확인해 최종 검토해야 합니다.</p>
  </LegalShell>;
}
