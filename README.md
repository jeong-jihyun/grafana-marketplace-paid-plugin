# PRJ-0378 — SIGNALBOARD for Grafana

Grafana 대시보드용 시계열 이상 징후 분석 Panel Plugin의 제품·기술·디자인 기획 저장소입니다.

> **상태:** 1단계(데이터 받기) 개발 완료, 검수 대기. 진행 상황과 실행 방법은 [docs/인수인계.md](docs/인수인계.md)에 있습니다. Marketplace 계약·심사·서명·게시와 유료 판매는 아직 시작하지 않았습니다.

## 제품 방향
- 핵심 제품: Grafana Panel Plugin
- 입력: Grafana가 패널에 전달한 DataFrame
- MVP: 사용자 기준 또는 실제 전달된 기준값을 활용한 이상 후보 표시
- 미포함: 별도 모바일 앱, 외부 LLM 전송, 자동 원인 진단/조치, 자체 결제·구매자 관리, 불필요한 백엔드
- 기준이 없으면 임의 정상 범위를 생성하지 않습니다.

## 기준 문서
모든 최신 상세 문서는 [docs/README.md](docs/README.md)에서 확인하세요. 현재 기준은 다음과 같습니다.
- [제품 기획·디자인 검토 v1.2](docs/PRJ-0378_제품기획-디자인-검토_v1.2.md)
- [기능 정의서 v1.2](docs/PRJ-0378_기능정의서_v1.2.md)
- [API/데이터 인터페이스 설계서 v1.2](docs/PRJ-0378_API-설계서_v1.2.md)
- [UI 설계서 v1.2](docs/PRJ-0378_UI-설계서_v1.2.md)
- [디자인 시스템 v1.2](docs/PRJ-0378_디자인시스템_v1.2.md)

v1.0 DOCX는 이력 보존용 초안입니다. v1.2와 충돌하는 내용은 v1.2를 우선합니다.

## 공식 참고자료
- https://grafana.com/legal/plugins/
- https://grafana.com/docs/learning-hub/plugin-development/04-marketplace/02-is-the-marketplace-for-you/
- https://grafana.com/developers/plugin-tools/publish-a-plugin/publish-a-plugin
- https://grafana.com/developers/plugin-tools/publish-a-plugin/publishing-best-practices

Marketplace 수수료, 지급, 판매자 자격, 한국 세금·정산 및 지원 SLA는 최신 계약과 공식 문서 확인 전 확정하지 않습니다.
