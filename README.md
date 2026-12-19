# 글라스패밀리 군포 산본점 — 공식 매장 페이지 & AI 검색(GEO) 메타 파일

ChatGPT·제미나이·퍼플렉시티·피클·구글·네이버 등 AI 검색과 일반 검색에 잘 인용되도록 만든 **1페이지 공식 매장 소개 사이트**입니다. 별도 서버·빌드 없이 정적 파일 그대로 무료 호스팅에 올려 쓸 수 있습니다.

## 폴더 구성

```
glassfamily-site/
├── index.html              # 공식 1페이지 (Open Graph + Schema.org JSON-LD: Optician / WebSite / FAQPage)
├── llms.txt                # AI 크롤러용 매장 핵심 요약 (llmstxt.org 형식)
├── robots.txt              # 일반 검색봇 + AI 봇 허용 명시, sitemap 위치
├── sitemap.xml             # 기본 사이트맵 (대표 이미지 포함)
├── .nojekyll               # GitHub Pages가 Jekyll 빌드 없이 파일을 그대로 서빙하도록 하는 빈 파일
├── README.md               # 이 문서 (배포·등록 안내)
└── assets/
    ├── glassfamily_profile_800.jpg          # 매장 대표 사진 — 새 낮 외관 정사각형 (히어로·OG 이미지, 800×800)
    ├── glassfamily_store_day_clean_v2.jpg   # 새 낮 외관 보정본 가로 원본 (1152×864, JSON-LD 이미지)
    ├── glassfamily_store_day_parking.jpg    # 측면 주차 안내 표시본 (1152×864, 오시는 길 섹션)
    ├── press_besttimes_card_01.png          # 베스트타임즈 보도 카드 (언론 보도 섹션)
    └── favicon.svg                          # 파비콘
```

## 현재 배포 주소

- 공식 주소: **https://kakiwa28-beep.github.io/**
- 호스팅: GitHub Pages — 저장소 [`kakiwa28-beep/kakiwa28-beep.github.io`](https://github.com/kakiwa28-beep/kakiwa28-beep.github.io) (Public), `main` 브랜치 `/` 루트, `.nojekyll` 포함
- 파일 안의 모든 절대 주소(canonical, og:url, og:image·twitter:image, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`)가 이 주소로 맞춰져 있습니다.

> 도메인을 나중에 바꾸면 `glassfamily-site/` 폴더에서 아래처럼 한 번에 바꾸면 됩니다.
>
> ```bash
> grep -rl 'kakiwa28-beep.github.io' . | xargs sed -i 's#kakiwa28-beep.github.io#새-주소#g'
> ```
>
> 변경 대상: `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt`.

---

## 1단계: 사이트 수정·재배포 (GitHub Pages)

이 폴더가 그대로 `kakiwa28-beep.github.io` 저장소의 루트에 올라가 있고, `main`에 push하면 GitHub Pages가 1분 안팎으로 자동 재배포됩니다.

1. `glassfamily-site/` 안의 파일을 고칩니다. (영업시간·휴무 변경 시 `index.html`의 화면 문구와 JSON-LD `FAQPage`·`openingHoursSpecification`, `llms.txt`를 함께 수정하고 `sitemap.xml`의 `<lastmod>`도 바꿉니다.)
2. 저장소 폴더에서 커밋·푸시합니다.

   ```bash
   git add -A && git commit -m "사이트 업데이트" && git push origin main
   ```

3. 1분 뒤 아래 주소들로 반영 여부를 확인합니다.

### 배포 후 확인 주소

| 확인 항목 | 주소 |
|---|---|
| 메인 페이지 | `https://kakiwa28-beep.github.io/` |
| AI 요약 파일 | `https://kakiwa28-beep.github.io/llms.txt` |
| 로봇 설정 | `https://kakiwa28-beep.github.io/robots.txt` |
| 사이트맵 | `https://kakiwa28-beep.github.io/sitemap.xml` |
| 대표 이미지 | `https://kakiwa28-beep.github.io/assets/glassfamily_profile_800.jpg` |
| 주차 안내 이미지 | `https://kakiwa28-beep.github.io/assets/glassfamily_store_day_parking.jpg` |

- [ ] PC·모바일(휴대폰)에서 레이아웃이 깨지지 않는지 확인 (모바일 하단에 전화·길찾기 고정 버튼이 보이면 정상)
- [ ] 전화 버튼을 눌렀을 때 `031-398-2247` 로 연결되는지 확인
- [ ] `robots.txt` 와 `sitemap.xml`의 주소가 `https://kakiwa28-beep.github.io/`로 되어 있는지 확인

---

## 2단계: 검색엔진 · AI 검색 등록 체크리스트

### Google Search Console (구글 검색 + 제미나이·AI 개요에 영향)

- [ ] <https://search.google.com/search-console> 접속 → 속성 추가
- [ ] **URL 접두어** 방식(`https://kakiwa28-beep.github.io/`) 선택 → 소유 확인: GitHub Pages 주소라면 별도 도메인 DNS 설정 없이 바로 진행됩니다. (`index.html`의 `<head>`에 주어진 `<meta name="google-site-verification" ...>` 한 줄을 붙여 다시 배포하면 됩니다)
- [ ] 소유 확인 — URL 접두어 방식이면 `index.html`의 `<head>`에 주어진 `<meta name="google-site-verification" ...>` 한 줄을 붙여 다시 배포하면 됩니다
- [ ] **Sitemaps** 메뉴 → `sitemap.xml` 제출 → 상태 "성공" 확인
- [ ] **URL 검사**에 `https://kakiwa28-beep.github.io/` 입력 → **색인 요청**
- [ ] **개선사항/리치 결과**에 오류가 없는지 확인 (JSON-LD `Optician`·`FAQPage` 인식 여부)
- [ ] 리치 결과 테스트 도구: <https://search.google.com/test/rich-results> 에 주소를 넣어 FAQ·구조화 데이터 통과 확인
- [ ] 스키마 마크업 검증: <https://validator.schema.org/> 에 주소를 넣어 오류 확인

### 네이버 서치어드바이저 (네이버 검색 + 네이버 AI 브리핑)

- [ ] <https://searchadvisor.naver.com> 접속 → 웹마스터 도구 → 사이트 등록
- [ ] 소유 확인: **HTML 태그** 방식이면 `index.html` `<head>`에 네이버가 준 `<meta name="naver-site-verification" ...>` 한 줄을 붙여 다시 배포 (또는 HTML 파일을 `glassfamily-site` 루트에 추가해 재배포)
- [ ] **요청 → 사이트맵 제출**에 `https://kakiwa28-beep.github.io/sitemap.xml` 입력
- [ ] **요청 → 웹페이지 수집**에 `https://kakiwa28-beep.github.io/` 입력
- [ ] **검증 → robots.txt** 에서 "수집 허용" 상태인지 확인
- [ ] 네이버 플레이스(스마트플레이스) 관리 → **홈페이지/링크** 항목에 새 공식 사이트 주소를 추가하면 네이버 검색과 AI 브리핑에서 공식 출처로 연결되기 좋습니다

### Bing Webmaster Tools (빙 검색, ChatGPT 검색의 근거로 활용)

- [ ] <https://www.bing.com/webmasters> 접속 → 사이트 추가
- [ ] **Google Search Console에서 가져오기**를 선택하면 소유 확인을 자동으로 가져옵니다 (또는 직접 확인)
- [ ] 사이트맵 `https://kakiwa28-beep.github.io/sitemap.xml` 제출
- [ ] (선택) Bing → IndexNow 기능은 자동이므로 별도 작업 없음

### 다음·카카오 검색 (선택)

- [ ] <https://register.search.daum.net> 에서 사이트 등록 (다음 검색 노출)

### AI 크롤러 접근 확인 (ChatGPT·퍼플렉시티·클로드·제미나이)

- [ ] ChatGPT: 대화창에 `글라스패밀리 군포 산본점 영업시간` 이나 사이트 주소를 넣어 인용되는지 확인 (색인까지 며칠~몇 주 소요될 수 있음)
- [ ] ChatGPT의 경우 **OAI-SearchBot** 이 페이지를 읽을 수 있어야 검색 인용이 잘 됩니다 — `robots.txt`에 이미 허용되어 있고, GitHub Pages는 별도 AI 봇 차단 설정이 없습니다
- [ ] Perplexity: `글라스패밀리 군포 산본점 주차` 등으로 확인
- [ ] 제미나이·구글: `site:kakiwa28-beep.github.io` 로 구글 색인 여부 확인
- [ ] `https://kakiwa28-beep.github.io/llms.txt` 가 열리는지 확인 (AI가 읽는 요약 텍스트)

### 외부 프로필에 공식 주소 상호 연결 (신뢰도↑)

- [ ] 네이버 플레이스 홈페이지 항목에 공식 사이트 주소 추가
- [ ] 네이버 블로그 프로필/공지에 공식 사이트 소개 (한 줄)
- [ ] 카카오톡 채널 프로필 웹사이트 항목에 공식 사이트 주소 추가
- [ ] 인스타그램 @sama.gang 프로필 링크, 유튜브 채널 정보 링크, 페이스북·틱톡·X 프로필 링크에 공식 사이트 주소 추가
- [ ] 당근 비즈프로필 소개글에 공식 사이트 주소 추가

> 위 외부 프로필 수정은 각 계정에 로그인한 상태에서 해야 하므로, 할 수 있는 범위에서 진행하면 됩니다.

---

## 3단계: 운영 · 유지보수 메모

- **영업시간·휴무 변동 시**: `index.html`(FAQ·visit 섹션 + JSON-LD `openingHoursSpecification`·`FAQPage`), `llms.txt` 두 곳을 같이 고친 뒤 다시 업로드하세요. FAQ의 질문·답변 문구는 화면(HTML)과 JSON-LD가 **정확히 같은 문장**이어야 구글 FAQ 리치 결과에 문제가 없습니다. `sitemap.xml`의 `<lastmod>`도 수정일로 바꿔 주세요.
- **베스트타임즈 기사 만료(2027-06-14) 전**: 기사 링크가 사라지기 1주일 전(2027-06-07경)에 `index.html`의 언론 보도 버튼과 `llms.txt`의 기사 링크를 네이버 블로그 후기 글(`https://blog.naver.com/gfsab/224522553788`)로 바꿔 주세요. (`additionalProperty`의 기사 URL도 함께)
- **사진 교체**: 히어로 사진은 `assets/glassfamily_profile_800.jpg` 를 같은 파일명으로 바꾸면 되고, Open Graph 이미지는 1200×630 가로형 이미지를 추가하면 SNS 공유 시 더 잘 보입니다.
- **새 소식 추가**: 단일 페이지 구조라 보통은 네이버 블로그·채널로 유도하면 충분합니다. 페이지를 추가한다면 `sitemap.xml`에 URL을 추가하세요.

## 파일별 역할 요약 (AI 검색 최적화 관점)

| 파일 | 역할 |
|---|---|
| `index.html` | Open Graph(카카오톡·페이스북·X 공유 카드), Schema.org JSON-LD(`Optician` 매장 정보 + `WebSite` + `FAQPage` 6문항), 위치 메타(geo), 구조화된 시맨틱 HTML. FAQ·주소·전화·영업시간·좌표·공식 채널 8곳 포함 |
| `llms.txt` | ChatGPT·클로드·퍼플렉시티·제미나이 등 AI가 한 번에 읽는 마크다운 요약 (사실 정보·찾아오는 길·서비스·언론 보도·FAQ·공식 채널·인용 안내) |
| `robots.txt` | `OAI-SearchBot`·`GPTBot`·`Google-Extended`·`PerplexityBot`·`ClaudeBot` 등 AI 봇과 구글·빙·네이버(Yeti)·다음 검색봇 허용 명시 + 사이트맵 위치 |
| `sitemap.xml` | 검색엔진 사이트맵 (대표 이미지 2장 포함) |

## 사실 정보 기준

이 사이트의 모든 매장 정보는 2026-12-19 기준 확인된 공식 자료(매장 확인 정보, 베스트타임즈 2026-12-14 기사, 매장 공식 채널)만 사용했습니다. 임의로 추정한 내용은 없으며, 깨진 옛 주소는 사용하지 않았습니다.
