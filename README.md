# 🛒 11st-menu (11번가 ID 검수 / 카테고리 관리 도구)

11번가 상품의 **ID 검수**, **카테고리 추천/검증**, **키워드 하이라이트** 기능을 제공하는 웹 기반 관리 도구입니다.
Vue + jQuery + Bootstrap 기반의 정적 웹 애플리케이션으로, 별도의 빌드 과정 없이 브라우저에서 바로 실행할 수 있습니다.

---

## ✨ 주요 기능

| 기능 | 설명 |
| --- | --- |
| 🔍 **ID 검수** | 상품번호(ID)를 입력하여 상품 정보(이미지, 상품명, 가격, 브랜드, 셀러 등)를 조회 및 표시 |
| 🗂️ **카테고리 추천** | 상품명 키워드를 기반으로 적정 카테고리를 추천 |
| ✅ **카테고리 검증** | 카테고리 양식 및 유효성 검사 (`검카체크.js`) |
| 🎨 **키워드 하이라이트** | 검색/표시 카테고리에서 키워드를 색상으로 강조 |
| 💬 **툴팁 선택** | 툴팁 기반의 빠른 카테고리 선택 (다중 선택 지원) |
| 📋 **복사/이동** | 클릭 한 번으로 텍스트 복사, 카탈로그 링크 이동 |
| 🔎 **빅이미지 보기** | 상품 이미지 확대 (`bigimage.js`) |
| 📤 **WPS 연동** | WPS 다차원 테이블 Webhook으로 상품 데이터 전송 (`supabase.js`) |

---

## 🚀 실행 방법

### 1) 로컬 서버 실행 (권장)
정적 리소스이므로 임의의 HTTP 서버로 실행합니다.

```bash
# Python
python -m http.server 8080

# 또는 Node.js (serve)
npx serve .
```

이후 브라우저에서 접속:
```
http://localhost:8080/index.html
```

### 2) API 서버 (선택)
백엔드 연동이 필요한 경우 `api.js` 를 Node.js 로 실행합니다.

```bash
node api.js      # 기본 포트 3100
```

---

## 📁 프로젝트 구조

```
.
├── index.html              # 진입점 (라이브러리 및 모듈 로드)
├── t.css / t1.css          # 커스텀 스타일
│
├── tt.js                   # 메인 Vue 컴포넌트 (카테고리 추천 시스템 핵심)
├── t.js                    # UI 로직
├── sub.js                  # 재사용 가능한 유틸리티 함수 모음
├── tooltip.js              # 툴팁 위치 계산 및 렌더링
├── ttmodal.js              # 모달 컴포넌트
│
├── keyword.js              # 키워드 처리
├── kwd.js                  # 키워드 사전/데이터
├── 검카체크.js              # 카테고리 유효성 검증 (검색 카테고리 체크)
├── constants.js            # 상품 상태, 색상, 카테고리 순서 등 상수
│
├── image.js / bigimage.js  # 이미지 처리 및 확대 보기
├── font.js                 # 폰트 설정
├── 성별판별.js              # 성별 판별 로직
│
├── api.js                  # 11번가 상품 정보 조회 API (Express)
├── test.js                 # API 연동 테스트 스크립트
├── supabase.js             # WPS Webhook 전송 모듈
│
├── all.json / cate.js      # 카테고리/상품 데이터
├── categoryRanking.js      # 카테고리 랭킹 데이터
│
├── vue.min.js              # Vue 2
├── jquery-3.6.0.slim.min.js
├── axios.min.js
├── bootstrap.min.css / bootstrap.bundle.min.js
└── toastify.min.{css,js}   # 알림(토스트) UI
```

> 라이브러리 파일(Vue, jQuery, Bootstrap, Axios, Toastify)은 로컬 번들로 포함되어 있습니다.

---

## 🛠️ 기술 스택

- **프론트엔드**: Vue 2, Vanilla JS (ES Modules)
- **UI/스타일**: Bootstrap 5, 커스텀 CSS
- **HTTP 통신**: Axios, jQuery
- **알림**: Toastify.js
- **백엔드(선택)**: Node.js + Express

---

## ⚙️ 설정

상단의 ⚙️ 버튼을 클릭하면 **검색카테고리 설정** 모달이 열립니다.
- 전시카테고리 표시 여부
- 셀러 정보 표시 여부
- 기타 표시 옵션

---

## 📌 참고 문서

- [`설명서.md`](./설명서.md) — 프로젝트 상세 설명 (파일별 역할)
- [`개발이력.md`](./개발이력.md) — 개발 이력
- [`카테고리수정_기능가이드.md`](./카테고리수정_기능가이드.md) — 카테고리 수정 기능 가이드
- [`bigimage-README.md`](./bigimage-README.md) — 빅이미지 모듈 설명
- [`AGENTS.md`](./AGENTS.md) — 기여 가이드라인

---

## ⚠️ 주의사항

- 일부 파일에 **내부 API 주소** 및 **Webhook URL** 이 포함되어 있습니다. 외부 공개 전 민감 정보를 반드시 확인하세요.
- `api.js` 의 내부 API 호스트는 환경에 맞게 교체하여 사용하세요.
- 자동화된 테스트 프레임워크는 현재 구성되어 있지 않습니다. 주요 로직 변경 시 `node test.js` 로 연동을 검증해 주세요.

---

## 📜 라이선스

내부용 프로젝트입니다. 별도의 오픈소스 라이선스가 명시되어 있지 않습니다.
