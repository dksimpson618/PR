# AI 물류 컨설팅 개인 브랜딩 랜딩 페이지

물류 분야의 비용·비효율 문제를 AI 시뮬레이션으로 개선하는 **개인 브랜딩 모바일 랜딩 페이지**입니다.  
빌드 도구 없이 HTML / CSS / JS 세 파일로 구성된 정적 사이트입니다.

---

## 프로젝트 구조

```
PR/
├── index.html   # 페이지 마크업 (시맨틱 HTML5, lang="ko")
├── styles.css   # 디자인 토큰 · 모바일 퍼스트 스타일
├── script.js    # 가벼운 인터랙션 (스크롤, 페이드인)
└── README.md
```

---

## 페이지 섹션

| 섹션 | 설명 |
|------|------|
| **헤더** | 이름 로고, 섹션 앵커 네비게이션 |
| **히어로** | 핵심 메시지 + 무료 상담 신청 버튼 |
| **물류 시뮬레이션 사례** | 재고 회전율 개선, 배송 노선 최적화, 공정 병목 해소 — 카드 3개 |
| **업무 프로세스** | 현장 파악 → 시뮬레이션 모델링 → 실험 → 개선안 도출 (4단계 타임라인) |
| **데이터 분석 및 시각화** | 운영 데이터 분석, 흐름 시각화, 성과 대시보드, AI 예측 모델 |
| **CTA / 연락** | 이메일 · LinkedIn 링크 |
| **푸터** | 저작권 · 맨 위로 버튼 |

---

## 로컬 실행

### Node.js (권장, v18+)

```bash
npx serve . --listen 3000
```

브라우저에서 **[http://localhost:3000](http://localhost:3000)** 으로 접속합니다.

### 파일 직접 열기

빌드 과정이 없으므로 `index.html`을 브라우저로 바로 열어도 동작합니다.

```bash
# Windows
start index.html
```

---

## 커스터마이징

### 이름 · 연락처 교체

`index.html` 안에서 아래 세 곳을 실제 정보로 수정합니다.

| 위치 | 플레이스홀더 | 교체 내용 |
|------|-------------|-----------|
| `<title>` / `.logo` / `<footer>` | `홍길동` | 본인 이름 |
| `mailto:contact@example.com` | 이메일 주소 | 실제 이메일 |
| LinkedIn `href="#"` | `#` | LinkedIn 프로필 URL |

### 테마 컬러 변경

`styles.css` 최상단 `:root` 블록에서 CSS 변수만 바꾸면 전체 팔레트가 교체됩니다.

```css
:root {
  --accent:       #1e6ef4;   /* 메인 액센트 컬러 */
  --accent-dark:  #1558d0;   /* 호버 시 어두운 버전 */
  --accent-light: #e8f0fe;   /* 배지·호버 배경 */
  --bg:           #f8f9fc;   /* 전체 배경 */
  --surface:      #ffffff;   /* 카드 배경 */
}
```

### 사례 카드 내용 수정

`index.html`의 `<section id="cases">` 안에 있는 `.card` 세 개를 편집합니다.  
카드 하나의 구조는 다음과 같습니다.

```html
<article class="card">
  <div class="card-icon">📦</div>
  <h3>제목</h3>
  <p>설명 텍스트. <strong>수치 강조</strong> 가능.</p>
  <span class="tag">태그</span>
</article>
```

---

## 기술 스택

- **HTML5** — 시맨틱 마크업 (`header`, `main`, `section`, `footer`)
- **CSS3** — CSS 변수, Flexbox, Grid, `prefers-reduced-motion` 지원
- **Vanilla JS** — IntersectionObserver(페이드인), 스크롤 헤더 그림자, 앵커 스무스 스크롤
- **Noto Sans KR** (Google Fonts) — 한국어 최적화 폰트
- 외부 라이브러리 · 빌드 도구 **없음**

---

## 브라우저 지원

모바일 우선으로 설계되었으며, 아래 환경에서 정상 동작합니다.

- iOS Safari 15+
- Android Chrome 100+
- 데스크톱 Chrome / Edge / Firefox / Safari 최신 버전

---

## 라이선스

개인 브랜딩 용도로 자유롭게 사용·수정할 수 있습니다.
