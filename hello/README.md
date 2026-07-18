# 택스메이트 (TaxMate Demo)

국세청 홈택스와 유사한 정보 구조에서 영감을 받은 **교육·UI 연습용 세무 포털 데모**입니다. 실제 국세청 홈택스와 무관하며, 실제 인증·세금 신고·납부·공공 API 연동을 절대 수행하지 않습니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 표시된 로컬 주소를 열면 됩니다. 배포용 확인은 `npm run build`, 코드 검사는 `npm run lint`를 사용합니다.

## 주요 기능

- 반응형 메인, 로그인, 마이페이지, 전자민원, 세금 신고, 납부, 증명서, 공지, FAQ, 고객센터
- 다크 모드, 모바일 메뉴, Breadcrumb, Toast, Modal, Skeleton Loading, Spinner
- 공지 검색·정렬·페이지 버튼, 납부 필터, 가짜 PDF 생성
- JSON 기반 목업 API 지연 처리 및 완전한 더미 데이터

## 프로젝트 구조

```
src/
├─ components/     # 공통 UI 컴포넌트
├─ hooks/          # 비동기 데이터 로딩 훅
├─ layouts/        # 헤더·푸터를 포함한 앱 레이아웃
├─ mock/           # users, notices, tax, certificates, payments 목업 JSON
├─ pages/          # 라우팅 화면
├─ services/       # 목업 API 계층
├─ styles/         # Tailwind 전역 스타일
├─ types/          # TypeScript 타입
└─ utils/          # 포맷 및 가짜 PDF 유틸리티
```

## 안내

모든 버튼의 인증·결제·신고 동작은 토스트 또는 안내 메시지로만 처리됩니다. 증명서 PDF는 데모 문구가 포함된 가짜 파일이며 법적 효력이 없습니다. 독립적인 `택스메이트` 브랜딩과 Lucide 아이콘만 사용했으며 실제 홈택스의 로고·이미지·상표·데이터를 사용하지 않습니다.
