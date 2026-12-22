# EPASA LAB 홈페이지

Edge Physical AI Systems Architecture Lab (동아대학교) 홈페이지 소스입니다.

> **홈페이지 내용은 거의 전부 `src/labData.ts` 한 파일에 있습니다.**
> 논문·멤버·뉴스·프로젝트·연구 분야·연락처를 고칠 때는 이 파일만 수정하면 되고, 다른 파일은 건드리지 않아도 됩니다.

---

## 1. 수정하는 방법 (GitHub 웹에서, 설치 필요 없음)

1. GitHub 저장소에서 `src` → `labData.ts`를 엽니다.
2. 오른쪽 위 **연필 아이콘(Edit this file)** 을 누릅니다.
3. 내용을 고칩니다. 아래 [3. 항목별 수정 방법](#3-항목별-수정-방법)의 예시를 복사해서 값만 바꾸면 됩니다.
4. 오른쪽 위 **Commit changes...** 를 누르고, 메시지(예: `논문 추가`)를 적은 뒤 다시 **Commit changes** 를 누릅니다.
5. 1~2분 정도 지나면 Vercel이 자동으로 사이트를 다시 배포합니다. 새로고침해서 확인하세요.

**사진 올리기:** 저장소에서 `public` → `images` 폴더로 들어가 **Add file → Upload files** 로 올립니다.
`labData.ts`에는 `"images/파일이름.jpg"`처럼 적습니다. `public/`은 앞에 붙이지 않습니다.

**실수했을 때:** 문법이 틀리면 배포가 실패하고, 사이트는 **직전 버전 그대로** 유지됩니다(사이트가 깨지지는 않습니다).
`labData.ts` 화면의 **History** 에서 이전 버전을 확인하거나, 연락 주시면 바로 고치겠습니다.

---

## 2. 파일 구조

| 파일 | 담당 | 수정 빈도 |
|---|---|---|
| **`src/labData.ts`** | **모든 내용 (논문, 멤버, 뉴스, 프로젝트, 연구 분야, 연락처)** | **자주** |
| `public/images/` | 멤버 사진 등 이미지 파일 | 가끔 |
| `src/types/lab.ts` | `labData.ts`에 들어갈 항목의 형식 정의 | 새 항목을 만들 때만 |
| `src/App.tsx` | 페이지 구성(메인 화면 순서, 주소) | 거의 없음 |
| `src/components/Navbar.tsx` | 상단 메뉴 | 거의 없음 |
| `src/components/Hero.tsx` | 메인 대문 이미지·연구실 이름·최신 소식 한 줄 | 거의 없음 (내용은 `labData.ts`) |
| `src/components/NewsSection.tsx` | 메인 화면 News 미리보기 (최신 3건 카드) | 거의 없음 |
| `src/pages/NewsPage.tsx`, `NewsDetailPage.tsx` | News 전체 목록 / 상세 페이지 | 거의 없음 |
| `src/utils/news.ts` | 뉴스 종류(award/paper/member/news)별 이름·색 | 거의 없음 |
| `src/components/ResearchSection.tsx` | Research 화면 | 거의 없음 |
| `src/components/PublicationsSection.tsx` | Publications 화면 (최신순 목록, 검색) | 거의 없음 |
| `src/pages/MembersHubPage.tsx` | Members 목록 화면 (직책별 묶기) | 거의 없음 |
| `src/pages/MemberDetailPage.tsx` | 멤버 상세 화면 (학력, 경력, 논문) | 거의 없음 |
| `src/components/ProjectsSection.tsx` | Projects 화면 (과제 카드) | 거의 없음 |
| `src/pages/ProjectDetailPage.tsx` | 과제 상세 페이지 | 거의 없음 |
| `src/components/ContactSection.tsx`, `Footer.tsx` | 연락처, 하단 | 거의 없음 |

---

## 3. 항목별 수정 방법

모든 항목은 `{ ... },` 묶음 하나가 1건입니다. **기존 묶음 하나를 통째로 복사해 붙여 넣고 값만 바꾸는 것**이 가장 안전합니다.

### 3-1. 논문 추가 (`publications`)

Publications 화면(**Publications (2026~)**)에는 **2026년 이후 실적만** 넣습니다. 이전 실적은 교수님 Google Scholar에서 볼 수 있습니다.
저널·학회, 국내·국제 구분 없이 **최신 논문이 맨 위**에 오도록 자동 정렬되고, 연도별로 묶여서 나옵니다. 파일 안의 순서는 상관없습니다.

```ts
    {
      id: "p2027-01",
      title: "논문 제목",
      authors: "Hyunwoo Kim, Myeongwoon Jeon",
      venue: "학회/저널 이름 (장소)",
      year: 2027,
      date: "2027-05-20",
      labels: ["Conference"],
      link: "https://...",
      tags: ["KV Cache", "Edge AI"]
    },
```

| 항목 | 설명 |
|---|---|
| `id` | 겹치면 안 되는 고유 이름 (예: `p2027-01`, `p2027-02` …) |
| `year` | 숫자라서 따옴표 없이 씁니다 (`2027`) |
| `date` | 게재일·발표일 `"YYYY-MM-DD"`. 같은 해 안에서 최신순 정렬에 쓰입니다. 모르면 줄을 지워도 됩니다 |
| `venue` | 학회·저널 이름. 국내/국제, 저널/학회 구분은 이름으로 알 수 있게 적습니다 |
| `labels` | 제목 위에 나오는 구분 표시. 저널은 `["SCI", "Journal"]`(또는 `"SCIE"`, `"KCI"`), 학회는 `["Conference"]`, 특허는 `["Patent"]` |
| `link` | DOI 등 논문 주소. 없으면 이 줄을 지웁니다 |
| `tags` | 연구 키워드, 수상 내역 (예: `"Best Paper Award"`). 없으면 `[]` |

**특허**도 같은 형식으로 넣습니다. `venue`에 `"US Patent Application, Pub. No. ..."`(공개) 또는 `"US Patent No. ..."`(등록)처럼 적고, `labels`에 `"Patent"`를 넣어주세요.

**멤버 페이지에 논문 연결하기:** 학생 멤버의 `publicationIds`에 논문 `id`를 추가합니다.
예: `publicationIds: ["dc1", "p2027-01"]`
(`authors`에 멤버 `name`과 똑같은 이름이 들어 있으면 자동으로도 연결됩니다.)

**교수님 멤버 페이지**에는 논문 목록 대신 Google Scholar 링크가 나옵니다(`links.scholar`에 주소가 있으면 논문 목록 대신 Scholar 버튼이 표시됨).

### 3-2. 멤버 추가·수정 (`members`)

```ts
    {
      id: "m6",
      name: "Gildong Hong",
      role: "M.S. Student",
      image: "images/student.png",
      bio: "1st year M.S. Student, Dong-A Univ.",
      shortIntro: "한 줄 소개 (없으면 줄 삭제)",
      email: "example@donga.ac.kr",
      links: {
        scholar: "https://scholar.google.com/...",
        linkedin: "https://linkedin.com/in/...",
        github: "https://github.com/..."
      },
      publicationIds: ["dc1"]
    },
```

- **`role`은 아래 중 하나를 글자 그대로** 적어야 Members 화면에서 그 순서로 묶입니다.
  `"Principal Investigator"`, `"Professor"`, `"Postdoctoral Researcher"`, `"Ph.D. Student"`, `"M.S. Student"`, `"Undergraduate Researcher"`, `"Alumni"`
- 졸업한 멤버는 지우지 말고 `role`을 `"Alumni"`로 바꾸면 졸업생 칸으로 옮겨집니다.
- `shortIntro`, `email`, `links`, `publicationIds`는 없으면 줄을 지워도 됩니다. `links` 안의 항목도 있는 것만 적으면 그 아이콘만 표시됩니다.
- `links.scholar`(Google Scholar 주소)를 넣으면, 그 멤버 페이지의 Publications 칸은 논문 목록 대신 Scholar 링크로 바뀝니다.
- 사진이 없으면 `"images/student.png"`(기본 이미지)를 씁니다.

학력·경력(현재 교수님 항목에 사용 중)은 다음 형식으로 추가합니다. 위에 적은 것부터 화면에 나옵니다.

```ts
      education: [
        { degree: "학위", institution: "학교", period: "2009 - 2014" },
      ],
      career: [
        { title: "회사·기관 (지역)", organization: "직책 / 부서", period: "2023 - 2025" },
      ],
```

### 3-3. 뉴스 (`news`) — 논문, 수상, 멤버 소식 등

**날짜 최신순으로 자동 정렬**되므로 파일 안의 순서는 상관없습니다. 소식은 여기에 나옵니다.

| 위치 | 내용 |
|---|---|
| 대문 사진 아래쪽 | 가장 최근 소식 1건 (누르면 `/news` 전체 목록) |
| 메인 화면 News 섹션 | 최신 3건을 카드로 (누르면 상세 페이지, **View all news** → 전체 목록) |
| `/news` (상단 메뉴 News) | 전체 소식 목록, 종류별 탭 |
| `/news/소식id` | 소식 상세 페이지 (본문, 사진, 링크, 이전/다음 소식) |

**가장 간단한 형태** (제목만):

```ts
    {
      id: "n3",
      date: "2026-12-01",
      type: "paper",
      content: "Paper accepted to KCC 2026"
    },
```

**상세 페이지까지 채운 형태**:

```ts
    {
      id: "n4",
      date: "2026-11-28",
      type: "award",
      content: "Hyunwoo Kim received the Best Paper Award at KCC 2026",
      description: "2026 한국컴퓨터종합학술대회(KCC)에서 우수논문상을 수상했습니다.\n\n논문 제목: ...",
      image: "images/news/2026-kcc-award.jpg",
      gallery: ["images/news/2026-kcc-1.jpg", "images/news/2026-kcc-2.jpg"],
      link: "https://..."
    },
```

| 항목 | 필수 | 설명 |
|---|---|---|
| `id` | O | 겹치지 않는 이름. 상세 페이지 주소가 됩니다 (`/news/n4`) |
| `date` | O | 반드시 `"YYYY-MM-DD"` 형식 (정렬 기준) |
| `content` | O | 제목. 대문·카드·목록에 보이는 한 줄 |
| `type` | | 아래 5개 중 하나. 생략하면 `"news"` |
| `description` | | 상세 페이지 본문. 줄을 바꾸려면 `\n`, 한 줄 띄우려면 `\n\n` |
| `image` | | 대표 사진. 카드·목록·상세 페이지 맨 위에 나옵니다 |
| `gallery` | | 상세 페이지 아래쪽에 추가로 보여줄 사진들 |
| `link` | | 관련 논문·기사 주소. 상세 페이지에 **View details** 버튼이 생깁니다 |

| `type` 값 | 표시 | 이럴 때 |
|---|---|---|
| `"award"` | AWARD (금색, 트로피) | 수상, 장학금 선정 |
| `"paper"` | PAPER (파란색) | 논문 accept·게재, 학회 발표 |
| `"patent"` | PATENT (보라색) | 특허 출원 공개, 특허 등록 |
| `"member"` | MEMBER (초록색) | 신입 멤버 합류, 졸업, 취업 |
| `"news"` | NEWS (회색) | 그 외 (과제 선정, 세미나, 행사 등) |

- **사진**: GitHub에서 `public/images/news/` 폴더에 올리고 `"images/news/파일이름.jpg"`로 적습니다(1. 사진 올리기 참고). 파일 이름은 영어·숫자·하이픈만 쓰세요. 휴대폰 원본은 용량이 크므로 가로 1200px 정도로 줄여서 올리는 것을 권장합니다.
- 논문 소식은 `publications`에도 따로 추가해야 Publications 화면과 멤버 페이지에 나옵니다.

### 3-4. 프로젝트·과제 (`projects`)

Projects 화면에 카드로 나오고(진행 중 과제가 먼저), 카드를 누르면 과제 상세 페이지(`/projects/과제id`)로 이동합니다.

```ts
    {
      id: "nrf-2027-edge-ai",
      title: "과제명",
      description: "카드와 상세 페이지 맨 위에 나오는 2~3줄 요약",
      image: "images/projects/파일이름.jpg",
      status: "ongoing",
      program: "한국연구재단 기초연구사업",
      period: "2027.03 – 2028.02",
      tags: ["Edge AI", "KV Cache"],
      memberIds: ["m1", "m2"],
      background: "연구 배경",
      objective: "연구 목표",
      tasks: [
        "주요 연구 내용 1",
        "주요 연구 내용 2"
      ],
      impact: "기대 효과",
      relatedNewsIds: ["관련 소식 id"]
    },
```

| 항목 | 필수 | 설명 |
|---|---|---|
| `id` | O | 겹치지 않는 이름. 상세 페이지 주소가 됩니다 |
| `title`, `description`, `image` | O | 과제명, 요약, 대표 사진 |
| `status` | O | `"ongoing"`(진행 중) 또는 `"completed"`(완료) |
| `program` | | 지원 기관·사업명 |
| `period` | | 수행 기간 |
| `tags` | | 키워드 |
| `memberIds` | | 참여 멤버의 `id` (`members`에 있는 `"m1"`, `"m3"` 등). 상세 페이지에 사진과 함께 나오고 멤버 페이지로 연결됩니다 |
| `background`, `objective`, `impact` | | 배경, 목표, 기대 효과. 줄바꿈은 `\n`, 문단 나눔은 `\n\n` |
| `tasks` | | 주요 연구 내용 (글머리 기호 목록) |
| `relatedNewsIds` | | 과제로 받은 상, 발표 등 관련 소식의 `id`. 상세 페이지 Achievements에 나옵니다 |

- 연구비 금액이나 과제번호는 보통 공개하지 않습니다.
- 기업 과제는 기업명·세부 내용 공개 여부를 교수님께 확인한 뒤 적어주세요.

### 3-5. 연구 분야

- **`researchAreas`**: 메인·Research 화면의 카드 3개입니다. `icon`은 `"Bot"`, `"Layers"`, `"Cpu"` 중 하나를 씁니다.
- **`detailedResearch`**: Research 화면의 상세 설명입니다. `descriptions` 문장 안에 `\n`을 넣으면 줄이 바뀝니다. 지금처럼 `\n→ 보충 설명` 형태로 쓰면 아랫줄에 화살표로 덧붙인 설명이 됩니다.

### 3-6. 연구실 정보·연락처

파일 맨 위의 `labName`, `missionStatement`, `heroImage`(대문 사진)와 맨 아래 `contact`(주소, 이메일, 전화, 지도)를 고치면 됩니다.
지도를 바꿀 때는 Google 지도 → 공유 → **지도 퍼가기**에서 나오는 `src="..."` 주소를 `mapUrl`에 넣습니다.

---

## 4. 자주 하는 실수

- **쉼표**: 묶음 `{ ... }` 뒤와 각 줄 끝에 `,`가 있어야 합니다. 빠지면 배포가 실패합니다.
- **따옴표**: 글자는 `"..."`로 감쌉니다. 내용 안에 `"`를 써야 하면 `\"`로 씁니다. 숫자(`year`)에는 따옴표를 쓰지 않습니다.
- **`id` 중복**: 같은 종류 안에서 `id`가 겹치면 안 됩니다.
- **철자**: `role`, `status`, `type`, `icon` 값은 위 목록과 대소문자까지 똑같아야 합니다.

---

## 5. 개발자용

```bash
npm install      # 처음 한 번
npm run dev      # 로컬 실행 (http://localhost:3000)
npm run lint     # 타입 검사 — labData.ts 수정 후 오류 확인용
npm run build    # 배포용 빌드
```

배포는 Vercel이 `main` 브랜치에 push될 때마다 자동으로 합니다. `vercel.json`은 새로고침 시 404가 나지 않도록 모든 경로를 `index.html`로 보내는 설정입니다.
