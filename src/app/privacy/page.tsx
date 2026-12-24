import type { Metadata } from 'next';
import { LegalSection, LegalShell } from '@/components/legal-shell';

export const metadata: Metadata = {
  title: '개인정보처리방침 | monocial',
  description: '모노셜의 개인정보 처리 목적, 항목, 보유 기간 및 이용자 권리를 안내합니다.',
};

export default function PrivacyPage() {
  return <LegalShell title="개인정보처리방침" eyebrow="PRIVACY POLICY" updated="2026년 12월 24일">
    <p className="legal-lead">모노셜은 서비스 제공에 필요한 개인정보를 처리하며, 목적과 보유 기간을 알기 쉽게 안내합니다. 이 방침은 모노셜 모바일 앱과 웹사이트에 적용됩니다.</p>
    <LegalSection title="1. 처리하는 개인정보와 이용 목적">
      <p>모노셜 앱은 별도 회원가입이나 로그인을 제공하지 않습니다. 이용자가 앱에서 설정한 프로필과 작성한 게시물은 개인 기기에 저장되어 앱 안에서 사용됩니다. 게시물의 반응과 팔로우 흐름은 앱에서 생성·시뮬레이션되며 실제 다른 이용자에게 게시물을 공개하거나 연결하지 않습니다.</p>
      <ul><li><b>기기 내 프로필 및 기록</b> 닉네임, 핸들, 자기소개, 프로필 사진, 게시글과 사진, 댓글, 반응 및 팔로우 기록</li><li><b>앱 이용 분석 정보</b> 화면 이름, 앱 시작·세션 등 이용 이벤트, 앱 버전, 운영체제·기기 정보, 앱 설치 식별자와 IP 주소 등</li><li><b>AI 댓글 요청</b> 이용자가 AI 댓글 기능을 실행할 때 요청에 포함되는 게시글 문구</li><li><b>문의</b> 이용자가 이메일로 보내는 문의 내용과 회신 주소</li></ul>
      <p>앱 이용 현황을 파악하고 기능을 개선하기 위해 Firebase Analytics(Google Analytics for Firebase)를 사용합니다. 앱 시작과 세션, 화면 조회 등 기본 이용 이벤트와 화면 이름, 앱 버전, 운영체제·기기 정보, 앱 설치 식별자 등이 처리될 수 있습니다. Android에서는 기기 설정과 SDK 동작에 따라 광고 ID가 수집될 수 있습니다. iOS Firebase Analytics는 광고 식별자 지원을 제외하도록 설정했습니다. Firebase Analytics 이벤트 값으로 게시물 문구·사진, 댓글 내용, 프로필 이름을 전송하지 않습니다. Google의 <a href="https://support.google.com/firebase/answer/6318039?hl=ko" target="_blank" rel="noreferrer">Firebase Analytics 데이터 수집 안내</a>에서 SDK의 기본 수집 항목을 확인할 수 있습니다.</p>
      <p>댓글 추천 기능을 직접 실행하면 추천 생성을 위해 입력한 게시물 문구(앱 코드 기준 최대 1,200자)가 Cloudflare Workers AI로 전송됩니다. 별도 자체 운영 서버 대신 Cloudflare Worker를 사용합니다. 현재 활성 배포 코드에서 확인한 Worker 주소는 monocial-comment-ai.dev-jcahn.workers.dev이며, 호출 모델 ID는 @cf/google/gemma-4-26b-a4b-it입니다.</p>
      <p>Cloudflare는 표준 추론 요청에서 입력·출력을 응답 처리에 필요한 기간이 지난 뒤 보유하지 않는다고 안내하며, 운영·보안·청구 목적의 일부 메타데이터는 별도로 처리될 수 있습니다. 자세한 내용은 <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noreferrer">Cloudflare Workers AI 데이터 안내</a>를 확인해 주세요.</p>
    </LegalSection>
    <LegalSection title="2. 보유 및 이용 기간">
      <p>개인정보는 처리 목적을 달성하거나 이용자가 계정을 삭제할 때 지체 없이 파기합니다. 다만 관계 법령에 따라 보존해야 하는 정보는 해당 법령이 정한 기간 동안 분리 보관합니다. Firebase Analytics 데이터의 보유 기간은 Firebase 프로젝트의 Analytics 설정을 따릅니다. 현재 설정값은 별도 확인이 필요하며, 백업 데이터와 기술 로그의 구체적인 삭제 주기도 실제 운영 환경에 맞춰 관리합니다.</p>
    </LegalSection>
    <LegalSection title="3. 광고 및 맞춤형 광고">
      <p>모노셜은 Google AdMob을 통해 앱 내 광고를 제공합니다. Google Mobile Ads SDK는 설정 및 운영체제에 따라 IP 주소, 앱 실행·탭·광고 시청 등 이용 상호작용, 진단 정보, 광고 ID와 앱 세트 ID 등 기기·계정 식별자를 광고 제공, 측정, 분석 및 부정 이용 방지 목적으로 수집·공유할 수 있습니다. 실제 적용 항목은 SDK 버전과 설정에 따라 달라집니다. Google의 데이터 이용 방식은 <a href="https://policies.google.com/technologies/partner-sites?hl=ko" target="_blank" rel="noreferrer">Google 파트너 사이트 및 앱에서의 데이터 이용 안내</a>에서 확인할 수 있습니다.</p>
      <p>앱은 Google User Messaging Platform(UMP)으로 동의 정보를 갱신하고 필요한 경우 동의 화면을 표시합니다. 운영 빌드에서는 Google SDK의 동의 상태가 광고 요청을 허용할 때 광고를 요청합니다. 이용자는 기기의 광고 ID 설정과 Google이 제공하는 동의 화면에서 가능한 선택을 관리할 수 있습니다. Google의 SDK별 안내는 <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure?hl=en" target="_blank" rel="noreferrer">Android 안내</a>와 <a href="https://developers.google.com/admob/ios/privacy/data-disclosure?hl=en" target="_blank" rel="noreferrer">iOS 안내</a>에서 확인할 수 있습니다.</p>
      <p className="legal-callout">현재 앱은 react-native-google-mobile-ads 17.6.1과 Google UMP 동의 흐름을 사용합니다. 실제 광고 메시지 설정, Google 계약 법인, 광고 데이터 보유 기간과 국외 이전 세부사항은 운영용 AdMob 설정과 계약을 확인해 보완해야 합니다.</p>
    </LegalSection>
    <LegalSection title="4. 제3자 제공 및 처리 위탁">
      <p>앱 이용 분석은 Google Firebase Analytics가 처리하고, 광고 제공 및 성과 측정에는 Google AdMob이 이용됩니다. 댓글 추천 요청은 Cloudflare Workers AI가 처리합니다. Google 및 Cloudflare와의 계약상 역할, 세부 수탁 업무, 관련 법인과 보유 기간은 실제 서비스 설정과 계약을 확인한 뒤 보완합니다.</p>
    </LegalSection>
    <LegalSection title="5. 국외 이전">
      <p>Google Firebase Analytics, Google AdMob 및 Cloudflare Workers AI 처리 과정에서 국외 사업자 또는 인프라가 관여할 수 있습니다. 이전받는 법인, 국가, 시기·방법, 항목, 목적, 보유 기간과 거부 방법은 실제 계약 및 배포 구성을 확인한 후 공개하고, 법령상 필요한 고지·동의 등 절차를 진행합니다.</p>
    </LegalSection>
    <LegalSection title="6. 이용자의 권리와 행사 방법">
      <p>이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리 정지 또는 동의 철회를 요청할 수 있습니다. 앱 설정의 데이터 삭제 기능은 프로필, 게시물, 사진과 앱 내 반응 기록을 이 기기에서 삭제합니다. 이 작업은 Google Firebase Analytics에 이미 전송된 데이터를 삭제하지 않으므로, Analytics 데이터에 관한 요청은 아래 이메일로 보내 주세요. 본인 확인이 필요한 경우 최소한의 확인 절차를 거쳐 처리합니다.</p>
    </LegalSection>
    <LegalSection title="7. 파기 및 안전성 확보">
      <p>보유 기간이 끝나거나 처리 목적이 달성된 정보는 복구할 수 없는 방법으로 삭제하거나, 전자적 파일은 재생할 수 없도록 파기합니다. 모노셜은 접근 통제와 전송·저장 과정의 보호 등 서비스 운영 환경에 맞는 안전 조치를 적용합니다.</p>
    </LegalSection>
    <LegalSection title="8. 개인정보 보호 문의">
      <p>개인정보 관련 문의와 권리 행사는 <a href="mailto:dev.jcahn@gmail.com">dev.jcahn@gmail.com</a>으로 연락해 주세요.</p>
    </LegalSection>
    <p className="legal-note">이 페이지는 현재 확인 가능한 앱 코드와 서비스 정보를 바탕으로 작성한 초안입니다. Firebase Analytics의 데이터 보유 설정, 운영용 AdMob 동의 메시지와 광고 ID, Google·Cloudflare의 계약 법인과 국외 이전 세부사항, 운영 주체의 법적 명칭은 실제 배포 설정과 계약을 확인해 갱신해야 합니다. Cloudflare Worker의 모델 ID는 현재 활성 배포 코드 기준으로 기재했습니다. 향후 모델이나 도메인을 변경하면 이 방침도 함께 갱신합니다.</p>
  </LegalShell>;
}
