// 👇 새로 추가하는 Education 양식
export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Career {
  title: string;     
  organization: string; 
  period: string;     
}

export interface Member {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  shortIntro?: string;
  email?: string;
  links?: {
    scholar?: string;
    linkedin?: string;
    github?: string;
  };
  publicationIds?: string[];
  // 👇 새로 추가하는 항목들 (?를 붙여서 필수가 아님을 표시)
  education?: Education[];
  experience?: string[];
  career?: Career[];
}

export type PublicationCategory =
  | 'intl-journal'
  | 'intl-conference'
  | 'domestic-journal'
  | 'domestic-conference'
  | 'patent';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: PublicationCategory; // 👈 추가
  link?: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  status: 'ongoing' | 'completed';
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ResearchDetail {
  topic: string; // 예: Research Topic #1 : Embedded AI
  subTopics: {
    title: string; // 예: Physical AI를 위한 임베디드 시스템 연구
    descriptions: string[]; // 세부 내용들 (글머리 기호)
  }[];
}

// 소식 종류: 목록·대문에 AWARD / PAPER / MEMBER / NEWS 표시로 나옵니다.
export type NewsType = 'news' | 'award' | 'paper' | 'member';

export interface NewsItem {
  id: string;
  date: string;              // "2026-12-01" 형식 (최신순 정렬 기준)
  content: string;           // 제목: 대문·목록에 보이는 한 줄
  type?: NewsType;           // 생략하면 'news'
  description?: string;      // 상세 페이지 본문 (선택, 줄바꿈은 \n)
  image?: string;            // 대표 사진, 예: "images/news/award.jpg" (선택)
  gallery?: string[];        // 상세 페이지에 추가로 보여줄 사진들 (선택)
  link?: string;             // 관련 기사·논문 링크 (선택)
}

export interface LabData {
  labName: string;
  missionStatement: string;
  heroImage: string;
  researchAreas: ResearchArea[];
  detailedResearch?: ResearchDetail[];
  publications: Publication[];
  members: Member[];
  projects: Project[];
  news: NewsItem[];
  contact: {
    address: string;
    email: string;
    phone: string;
    mapUrl: string;
  };
}
