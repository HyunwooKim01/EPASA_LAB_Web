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
| `src/components/NewsSection.tsx` | News 섹션 (메인 화면, `/news` 페이지), 수상 카드 | 거의 없음 |
| `src/components/ResearchSection.tsx` | Research 화면 | 거의 없음 |
| `src/components/PublicationsSection.tsx` | Publications 화면 (카테고리 탭, 검색) | 거의 없음 |
| `src/pages/MembersHubPage.tsx` | Members 목록 화면 (직책별 묶기) | 거의 없음 |
| `src/pages/MemberDetailPage.tsx` | 멤버 상세 화면 (학력, 경력, 논문) | 거의 없음 |
| `src/components/ProjectsSection.tsx` | Projects 화면 | 거의 없음 |
| `src/components/ContactSection.tsx`, `Footer.tsx` | 연락처, 하단 | 거의 없음 |

---

## 3. 항목별 수정 방법

모든 항목은 `{ ... },` 묶음 하나가 1건입니다. **기존 묶음 하나를 통째로 복사해 붙여 넣고 값만 바꾸는 것**이 가장 안전합니다.

### 3-1. 논문·특허 추가 (`publications`)

```ts
    {
      id: "dc1",
      title: "논문 제목",
      authors: "Hyunwoo Kim, Myeongwoon Jeon",
      venue: "학회/저널 이름 (장소)",
      year: 2026,
      category: "domestic-conference",
      link: "https://...",
      tags: ["KV Cache", "Edge AI"]
    },
```

| 항목 | 설명 |
|---|---|
| `id` | 겹치면 안 되는 고유 이름. 아래 규칙 권장 |
| `year` | 숫자라서 따옴표 없이 씁니다 (`2026`) |
| `category` | 아래 5개 중 하나를 **정확히** 적어야 Publications 화면의 해당 탭에 나옵니다 |
| `link` | 없으면 이 줄을 지웁니다 |
| `tags` | 연구 키워드. 없으면 `[]` |

| `category` 값 | 화면 탭 | `id` 규칙 예 |
|---|---|---|
| `"intl-journal"` | International Journals | `j1`, `j2` … |
| `"intl-conference"` | International Conferences | `c1`, `c2` … |
| `"domestic-journal"` | Domestic Journals | `dj1`, `dj2` … |
| `"domestic-conference"` | Domestic Conferences | `dc1`, `dc2` … |
| `"patent"` | Patents | `pat1`, `pat2` … |

화면에서는 카테고리별로, 그리고 연도 최신순으로 자동 정렬되므로 파일 안의 순서는 상관없습니다.

**멤버 페이지에 논문 연결하기:** 해당 멤버의 `publicationIds`에 논문 `id`를 추가합니다.
예: `publicationIds: ["dc1", "j1", "j2"]`
(`authors`에 멤버 `name`과 똑같은 이름이 들어 있으면 자동으로도 연결됩니다.)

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

### 3-3. 뉴스·수상 소식 (`news`)

**날짜 최신순으로 자동 정렬**되므로 파일 안의 순서는 상관없습니다. 소식은 이렇게 표시됩니다.

- **대문 사진 아래쪽**: 가장 최근 소식 1건이 한 줄로 뜨고, 누르면 News 섹션으로 내려갑니다.
- **메인 화면 News 섹션**: 최신 5건이 나옵니다(상단 메뉴의 News로도 이동 가능). 5건이 넘으면 **View all news** 버튼이 생깁니다.
- **`/news` 페이지**: 전체 소식이 나옵니다.

**일반 소식**

```ts
    {
      id: "n3",
      date: "2026-12-01",
      content: "소식 내용"
    },
```

**수상 소식**: `type: "award"`를 넣으면 News 섹션 맨 위 **AWARDS & HONORS** 칸에 트로피 카드로 크게 표시됩니다(최신 3건). 아래 소식 목록에도 트로피 아이콘과 함께 나옵니다.

```ts
    {
      id: "n4",
      date: "2026-11-28",
      type: "award",
      content: "Hyunwoo Kim, 2026 OO학회 추계학술대회 우수논문상 수상",
      link: "https://...",
      image: "images/news/2026-award.jpg"
    },
```

- `date`는 반드시 `"YYYY-MM-DD"` 형식으로 적습니다(정렬 기준).
- `link`(기사·논문 등)는 없으면 줄을 지웁니다. 있으면 카드를 눌렀을 때 그 링크가 열립니다.
- **사진**: `image: "images/news/파일이름.jpg"`를 추가하면 수상 카드 위쪽(일반 소식은 목록 오른쪽 작은 사진)에 나옵니다. 사진 파일은 GitHub에서 `public/images/news/` 폴더에 올립니다(1. 사진 올리기 참고). 파일 이름은 영어·숫자·하이픈만 쓰세요. 가로 사진(4:3)이 가장 잘 맞고, 비율이 다르면 가운데 기준으로 잘립니다. 가로 1200px 정도로 줄여서 올리는 것을 권장합니다.
- 수상한 논문은 `publications`에도 따로 추가하면 Publications 화면과 멤버 페이지에 같이 나옵니다.

### 3-4. 프로젝트 (`projects`)

```ts
    {
      id: "pr3",
      title: "과제명",
      description: "과제 설명",
      image: "https://... 또는 images/파일.jpg",
      status: "ongoing"
    },
```

`status`는 `"ongoing"`(진행 중) 또는 `"completed"`(완료) 중 하나입니다.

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
- **철자**: `category`, `role`, `status`, `icon` 값은 위 목록과 대소문자까지 똑같아야 합니다.

---

## 5. 개발자용

```bash
npm install      # 처음 한 번
npm run dev      # 로컬 실행 (http://localhost:3000)
npm run lint     # 타입 검사 — labData.ts 수정 후 오류 확인용
npm run build    # 배포용 빌드
```

배포는 Vercel이 `main` 브랜치에 push될 때마다 자동으로 합니다. `vercel.json`은 새로고침 시 404가 나지 않도록 모든 경로를 `index.html`로 보내는 설정입니다.
