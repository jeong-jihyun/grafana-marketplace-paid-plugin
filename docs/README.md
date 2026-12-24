# PRJ-0378 — SIGNALBOARD for Grafana

Grafana Marketplace에서 판매하는 유료 플러그인 사업·제품 설계 저장소입니다.

> **현재 상태:** 기획·디자인 산출물 단계. 플러그인 소스 코드, 빌드, 자동화 시험 및 Marketplace 입점 승인은 아직 완료되지 않았습니다.

## 제품 정의

SIGNALBOARD는 Grafana 대시보드에 설치하는 **시계열 이상 징후 분석 패널 플러그인**입니다. Grafana가 패널에 전달한 데이터에서 설정된 기준 범위를 벗어난 구간을 표시하고 관측값·기준값·편차·시간 범위가 포함된 요약을 제공합니다.

모바일 앱이 핵심 제품은 아닙니다. 기존 모바일 화면 시안은 개발자/파트너용 운영 콘솔의 반응형 미리보기로 재분류했습니다. 핵심 제품 경험은 Grafana 데스크톱 대시보드입니다.

## 문서 안내

- [제품 기획·디자인 검토 v1.2](PRJ-0378_제품기획-디자인-검토_v1.2.md) — 제품 범위, UX, 데이터 전제, 기술 구조, 보안, 사업성, 출시 게이트의 기준 문서
- [설계 요약 v1.2](design.md)\n- [기능 정의서 v1.2](PRJ-0378_기능정의서_v1.2.md)\n- [API/데이터 인터페이스 설계서 v1.2](PRJ-0378_API-설계서_v1.2.md)\n- [UI 설계서 v1.2](PRJ-0378_UI-설계서_v1.2.md)\n- [디자인 시스템 v1.2](PRJ-0378_디자인시스템_v1.2.md)\n- [개발 인계 및 검증 기준서 v1.0](PRJ-0378_개발인계-및-검증기준서_v1.0.md) — 구현 담당 AI를 위한 범위·수용 기준·검증 증빙 — 핵심 제품 방향과 디자인 원칙
- [반응형 운영 콘솔 프로토타입](PRJ-0378_모바일-인터랙티브-프로토타입-디자인-시안.html) — 기존 12개 화면을 운영 콘솔 관점에서 탐색하는 화면 시안
- `PRJ-0378_UI-설계서_v1.0.docx`, `PRJ-0378_기능정의서_v1.0.docx`, `PRJ-0378_API-설계서_v1.0.docx`, `PRJ-0378_디자인시스템_v1.0.docx` — 이전 상세 초안. v1.1과 충돌하는 항목은 v1.1을 우선하며 구현 전에 갱신 필요
- 디자인 콘셉트 이미지 및 모바일 미리보기 — 초기 시각 참고자료

## 중요 설계 원칙

1. Grafana Panel Plugin을 핵심 제품으로 우선 검토합니다.
2. 플러그인은 Grafana가 전달한 DataFrame만 분석합니다. 과거 기준 데이터가 없으면 정상 범위를 임의 생성하지 않습니다.
3. 기본 동작에서 대시보드 데이터를 외부로 보내지 않습니다.
4. MVP는 통계 기반 이상 구간 표시와 근거 요약에 집중합니다. AI 원인 진단·자동 조치·외부 LLM 전송은 제외합니다.
5. Marketplace 입점은 파트너 계약, Grafana Labs 별도 심사, 서명, 보안·호환성 유지 및 파트너 지원 의무를 전제로 합니다.
6. Grafana Labs가 Marketplace 청구·결제를 처리하고, 파트너가 제품 기술 지원을 제공합니다. 수수료율과 한국 정산 조건은 계약 전 미확정입니다.

## 프로토타입 안내

HTML 시안은 실제 동작하는 서비스가 아니라 화면 흐름을 검토하기 위한 프런트엔드 프로토타입입니다. 서버, 로그인, Marketplace 결제, Grafana 데이터 연동은 연결되지 않았으며 표시되는 수치·조직·취약점은 예시입니다.

## 공식 참고자료

- [Grafana Marketplace GA 발표](https://grafana.com/press/2026/10/20/marketplace-ga/)
- [Grafana Marketplace 소개](https://grafana.com/blog/grafana-marketplace/)
- [Grafana 플러그인 정책](https://grafana.com/legal/plugins/)
- [Marketplace 참여 조건](https://grafana.com/docs/learning-hub/plugin-development/04-marketplace/02-is-the-marketplace-for-you/)
- [플러그인 게시·상용화 절차](https://grafana.com/developers/plugin-tools/publish-a-plugin/publish-a-plugin)

## 문서 상태

v1.2가 현재 기획 기준 문서입니다. v1.0 DOCX는 이력 보존용 초안이며 v1.2와 충돌하는 항목은 v1.2를 우선합니다. 실제 플러그인 코드·빌드·시험·심사·계약을 완료했다는 의미는 아닙니다.
