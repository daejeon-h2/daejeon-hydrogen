# 대전수소기업협의회 홈페이지 — 운영 안내

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 홈 (공지사항·활동소식·보도자료 게시판, 포토갤러리, 일정 달력) |
| `about.html` | 협의회 소개 (회장 인사말·창립 선언문·비전·연혁·조직·오시는 길·FAQ) |
| `committees.html` | 분과위원회 (4개 분과 역할·2027 활동·참여 방법) |
| `members.html` | 창립 회원사 21개사 (사업 분야 필터) |
| `member-01.html` ~ `member-21.html` | 회원사별 제품·기술·실적·협력 희망 분야 |
| `status.html` | 대전 수소산업 현황 (출처 포함) |
| `notice.html` | 공지사항 (분류 필터, 제목을 누르면 펼침) |
| `news.html` | 활동소식 목록 (분류 필터) |
| `news-글ID.html` | 활동소식 글별 상세 페이지 |
| `press.html` | 보도자료 목록 |
| `gallery.html` | 포토갤러리 (사진 크게 보기) |
| `agenda.html` | 협의안건 (상태 필터, 다음 회의) |
| `plan.html` | 추진계획 (3대 방향·2027 중점 과제·분기별 일정) |
| `resources.html` | 자료실 (분류 필터, 내려받기) |
| `join.html` | 회원가입 (혜택·회비·절차·신청서·가입 FAQ) |
| `matching.html` | 수요·협력 요청 게시판 (요청 목록 + 등록·연결 신청 양식) |
| `suggest.html` | 회원사 건의함 (처리 절차 + 건의 양식) |
| `annual-report-2026.html` | 2026 연간 활동 보고서 (인쇄·PDF 저장 가능) |
| `404.html` | 없는 주소로 들어왔을 때 안내 페이지 (GitHub Pages가 자동 사용) |
| `apply.html` | 행사·교육 참가 신청 양식 |
| `contact.html` | 문의하기 양식 |
| `en.html` | 영문 소개 1장 |
| `calendar.ics` | 일정 구독 파일 (구글·아이폰·아웃룩 캘린더) |
| `search.html` | 사이트 검색 |
| `privacy.html` | 개인정보처리방침 |
| `terms.html` | 이용약관 |
| `robots.txt` · `llms.txt` · `rss.xml` · `sitemap.xml` | 검색엔진·AI 수집 허용, AI용 요약, 새 글 알림, 사이트맵 |
| `style.css` | 공통 디자인 |
| `main.js` | 모바일 메뉴, 필터, 탭, 4종 양식 전송, 방문자 통계, 카카오톡 채널, 링크 복사 |
| `calendar.js` | 홈 달력 일정 |
| `search.js` | 사이트 검색 |
| `` | 로고(logo.png), 공유 이미지(og-image.png, 1200×630), 파비콘(favicon.svg) — 임시 이미지 |

## 공개 전 반드시 바꿀 것

1. **주소**: 사이트 주소는 `https://daejeon-h2.github.io/`로 맞춰 두었습니다. 나중에 별도 도메인(예: .or.kr)을 사면 모든 파일에서 이 주소를 새 주소로 일괄 바꾸기 (VS Code: Ctrl+Shift+H)
2. **연락처·단체 정보**: `042-000-0000`, `info@your-domain.kr`(사무국 실제 이메일로 일괄 바꾸기), `(주소 입력)`, `(고유번호 입력)`, 영문 명칭과 회장 영문 표기(`en.html`)
3. **예시 콘텐츠**: 창립 선언문, 창립총회 안건, 공지사항, 보도자료, 회원사명, 분과 위원장, 회비 금액, 자료실은 **예시**입니다. 실제 내용으로 교체하세요. 회원사는 게재 동의를 받은 뒤 공개합니다.
4. **개인정보처리방침**(`privacy.html`): 괄호 안 항목(서비스명, 보유 기간, 보호책임자, 시행일)을 채우세요. 해외 서비스(Formspree·Mailchimp 등)를 쓰면 제5조 국외 이전을 작성하고, 쓰지 않으면 제5조를 지우세요.
5. **폼 연결**: `main.js`의 `FORM_ENDPOINT`에 신청 접수 주소를 넣으세요. 비워두면 메일 프로그램으로 전송됩니다.
6. **이미지**: ``의 로고·공유 이미지를 정식 로고로 교체
7. **지도**: `about.html` 오시는 길의 `map-box` 안에 카카오맵·네이버 지도 퍼가기 코드를 붙여넣기
8. **방문자 통계**(선택): `main.js`의 `GA4_ID` 또는 `NAVER_ANALYTICS_ID`에 ID 입력
9. **카카오톡 채널**: 카카오톡 채널을 만든 뒤 `main.js`의 `KAKAO_CHANNEL_URL`에 채널 주소 입력 → 모든 '카카오톡 채널' 버튼이 연결됩니다
10. **함께하는 기관**: 홈·협의회 소개의 '함께하는 기관' 칸에 실제 주관·후원·협력 기관명과 로고 입력 (대전상공회의소 주관 여부 확인)
11. **회원사 상세**: 회원사별 제품·실적·담당자를 회원사에게 받아 `member-XX.html`에 입력 (게재 동의 필수)
12. **수소산업 현황**(`status.html`): (입력) 항목을 대전시 자료로 채우고, 수치는 연 1회 갱신

## 새 글 올리는 법

### 활동소식
1. 기존 `news-*.html` 파일 하나를 복사해 `news-글ID.html`로 저장하고 제목·날짜·본문·사진을 수정
2. `news.html`의 `#news-list` 맨 위에 `<article>` 추가, 같은 파일 `<head>` JSON-LD 목록에도 추가
3. 바로 앞 최신 글의 '다음 글' 링크를 새 글로 연결
4. `rss.xml` 맨 위에 `<item>` 추가, `lastBuildDate` 갱신
5. `llms.txt` "최신 활동"에 한 줄 추가, `sitemap.xml`에 새 주소 추가
6. 홈(`index.html`) 활동소식 목록 교체

### 공지사항
- `notice.html`의 `#notice-list`에 `<details>` 블록 추가 (고정 공지는 `pinned` 클래스)
- 홈(`index.html`) 공지사항 탭 목록 교체

### 자료실
- ``에 파일을 넣고 `resources.html` 표에 한 줄 추가, 내려받기 버튼 `href`를 파일 경로로 지정

### 수요·협력 요청
- 사무국이 접수한 요청을 확인한 뒤 `matching.html`의 `#req-list`에 `<details>` 블록 추가 (번호 R-연도-순번)
- 연결이 끝나면 상태 태그를 '연결 완료'(gray)로 바꾸기

### 일정
- `calendar.js` 맨 위 목록을 수정하고, 같은 일정을 `calendar.ics`에도 반영 (구독자 캘린더에 자동 갱신)

### 행사 참가 신청
- `apply.html`의 '신청 행사' 목록에 `<option value="키" data-key="키">행사명 · 일시</option>` 추가
- 공지에서 `apply.html#키`로 연결하면 해당 행사가 미리 선택됩니다

※ 사이트 검색은 각 페이지를 직접 읽으므로 따로 고칠 필요가 없습니다. 새 페이지를 만들 때만 `search.js`의 `PAGES`에 파일명을 추가하세요.
※ 글 하나를 올릴 때 여러 파일을 고쳐야 하므로, 글 올리기가 잦으면 관리자 화면(CMS) 연결을 검토하세요.

## GitHub에 올리는 법

1. GitHub에서 무료 조직(Organization) `daejeon-h2` 만들기 (오른쪽 위 ＋ → New organization → Free)
2. 그 조직에 공개(Public) 저장소 `daejeon-h2.github.io` 만들기
3. 이 폴더 안의 모든 파일·폴더를 저장소에 올리기 (Add file → Upload files, `.nojekyll` 포함)
4. 저장소 Settings → Pages → Branch: `main` / `/(root)` 저장
5. 몇 분 뒤 https://daejeon-h2.github.io 접속 확인

이후 파일을 고쳐 저장(Commit)하면 공개 사이트에 자동으로 반영됩니다.

## 공개 후 할 일

- Google Search Console / 네이버 서치어드바이저에 사이트 등록 후 `sitemap.xml`, `rss.xml` 제출
- 구조화 데이터 검사: https://search.google.com/test/rich-results
- 이메일 새 글 알림 자동 발송이 필요하면 RSS-to-Email 서비스(예: Mailchimp RSS 캠페인, Stibee 등)에 `rss.xml`을 연결

## 참고

- `404.html`은 사이트가 주소 최상위(https://daejeon-h2.github.io/)에 있을 때 정상 표시됩니다. 저장소 이름을 `daejeon-h2.github.io`로 만들어야 최상위 주소가 됩니다.
- 연간 활동 보고서는 브라우저 인쇄에서 'PDF로 저장'을 고르면 PDF로 만들 수 있습니다.
