import { LabData } from './types/lab';

export const LAB_DATA: LabData = {
  labName: "EPASA LAB",
  missionStatement: `Edge Physical AI Systems Architecture Lab (EPASA)`,
  heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070",
  researchAreas: [
    {
      id: "ra1",
      title: "Embedded AI",
      description: "스마트팩토리, 로봇 등 Physical AI 환경에 적합한 저지연·고신뢰·저전력 임베디드 시스템 및 센서 융합 구조를 설계하고 산업 적용을 연구합니다.",
      icon: "Bot" // 로봇/물리적 AI를 상징하는 아이콘
    },
    {
      id: "ra2",
      title: "System Architecture for AI",
      description: "Generative AI 및 RAG 시스템의 고속 데이터 처리를 위한 스토리지 아키텍처를 최적화하고, 대규모 모델 학습·추론을 위한 계층 구조를 설계합니다.",
      icon: "Layers" // 아키텍처/계층 구조를 상징하는 아이콘
    },
    {
      id: "ra3",
      title: "Computational SSD & Optimization",
      description: "데이터 이동 없이 저장장치 내에서 연산을 처리하는 지능형 컨트롤러(Computational Storage)와 엣지 환경을 위한 AI 모델 경량화를 연구합니다.",
      icon: "Cpu" // 연산/최적화를 상징하는 아이콘
    }
  ],
  detailedResearch: [
    {
      topic: "Research Topic #1 : Embedded AI",
      subTopics: [
        {
          title: "Physical AI를 위한 임베디드 시스템 연구",
          descriptions: [
            "스마트팩토리, 로봇 등 Physical AI 응용 환경에 적합한 저장장치 및 임베디드 시스템 구조 설계\n→ 저지연·고신뢰·저전력 동작을 위한 실시간 제어 중심의 아키텍처 구현",
            "엣지 디바이스의 연속적 센서 데이터 처리에 최적화된 로컬 저장 및 처리 구조 개발\n→ 제한된 전력/공간 조건에서의 고신뢰성 데이터 기록 및 오류 복구 알고리즘 포함",
            "AI 모델 경량화 및 실시간 추론이 가능한 엣지형 임베디드 시스템 및 Architecture 연구"
          ]
        },
        {
          title: "AI × Embedded Systems 융합 기술의 산업 적용 연구",
          descriptions: [
            "임베디드 시스템과 경량 AI 기술을 융합하여, 공정 자동화, 품질 검사 등 산업 현장의 실질적인 문제를 해결할 수 있는 기술 개발",
            "센서 기반 임베디드 디바이스 + 소형 AI 모델로 실시간 분석·처리하는 시스템으로 구현",
            "제한된 전력·연산 자원 환경에서도 안정적으로 동작 가능한 저전력 AI 추론 엔진, 신뢰성 있는 로컬 저장 및 처리 구조를 설계\n→ AI 도입이 어려운 중소기업 및 전통 제조업체과 산학협력 과제, 기술이전 연계"
          ]
        }
      ]
    },
    {
      topic: "Research Topic #2 : Sys.Archi for AI",
      subTopics: [
        {
          title: "AI 워크로드 기반 System Architecture 연구",
          descriptions: [
            "Generative AI 및 RAG 시스템의 고속·대용량 데이터 입출력 요구에 맞춘 스토리지 아키텍처 최적화\n→ 읽기 집중형 I/O 패턴, 벡터 검색, 대용량 모델 호출 등에 특화된 구조 설계",
            "대규모 모델 학습·추론 환경에서의 지연 최소화 및 대역폭 극대화를 위한 계층 구조 분석 및 설계",
            "SSD 내부 데이터 흐름과 제어 경로 최적화, AI 연산의 효율성과 메모리/저장 계층 설계 문제를 통합적으로 해결"
          ]
        },
        {
          title: "Computational SSD 및 지능형 컨트롤러 연구",
          descriptions: [
            "연산 기능을 저장장치 내부로 통합하는 Computational Storage 구조 연구\n→ 데이터 이동 없이 저장장치 내에서 처리하여 시스템 병목과 에너지 소비를 줄이는 구조 설계",
            "벡터 인덱싱, 압축, LLM 추론 등 반복적인 연산을 컨트롤러 수준에서 처리하는 로직 개발\n→ 기존 호스트 연산 대비 I/O 병목 완화 및 응답 지연 최소화",
            "SSD 내부에 AI inference engine 또는 경량화된 AI 모델을 내장하는 구조 검토"
          ]
        }
      ]
    }
  ],
  publications: [
    // 🌟 International Journal Papers
    {
      id: "j1",
      title: "Adaptive Interference Mitigation for Multilevel Memory Devices",
      authors: "Myeongwoon Jeon, Kyungchul Kim, Sungkyu Chung, Seungjae Chung, Beomju Shin, Jungwoo Lee",
      venue: "IEICE Transactions Fundamentals of Electronics, Communications and Computer Sciences",
      year: 2011,
      category: "intl-journal",
      tags: ["Memory Devices"]
    },
    {
      id: "j2",
      title: "Bidirectional Limited-Magnitude Error Correction Codes for Flash Memories",
      authors: "Myeongwoon Jeon, Jungwoo Lee",
      venue: "IEICE Transactions on Fundamentals of Electronics, Communications and Computer Sciences",
      year: 2013,
      category: "intl-journal",
      tags: ["Flash Memory"]
    },
    {
      id: "j3",
      title: "Programmable State Distribution: Reliability-Oriented Distribution Shaping for High-Level NAND Flash Memory",
      authors: "Myeongwoon Jeon",
      venue: "IEEE Access, vol. 14, pp. 186403–186411",
      year: 2026,
      category: "intl-journal",
      link: "https://doi.org/10.1109/ACCESS.2026.3757895",
      tags: ["NAND Flash", "Reliability", "Constrained Coding"]
    },

    // 🌟 International Conferences
    {
      id: "c1",
      title: "SNR Adaptive Limited Constellation Sphere Decoding",
      authors: "Myeongwoon Jeon, Jungwoo Lee",
      venue: "IEEE Vehicular Technology Conference (Anchorage, USA)",
      year: 2009,
      category: "intl-conference",
      tags: ["Decoding"]
    },
    {
      id: "c2",
      title: "Interference Compensation Technique for Multilevel Flash Memory",
      authors: "Myeongwoon Jeon, Kyungchul Kim, Beomju Shin, Jungwoo Lee",
      venue: "IEEE Midwest Symposium on Circuits and Systems (Seoul, Korea)",
      year: 2011,
      category: "intl-conference",
      tags: ["Flash Memory"]
    },
    {
      id: "c3",
      title: "Limited magnitude error location parity check codes for flash memories",
      authors: "Myeongwoon Jeon, Kyungchul Kim, Beomju Shin, Jungwoo Lee",
      venue: "IEEE Midwest Symposium on Circuits and Systems (Boise, USA)",
      year: 2012,
      category: "intl-conference",
      tags: ["Flash Memory"]
    },
    {
      id: "c4",
      title: "Interference reduction modulation based on chirp spread spectrum for capsule endoscopy",
      authors: "Myeongwoon Jeon, Sungkyoo Chung, Beomju Shin, Jungwoo Lee",
      venue: "IEEE Workshop on Signal Processing Systems (Quebec, Canada)",
      year: 2012,
      category: "intl-conference",
      tags: ["Signal Processing"]
    },
    {
      id: "c5",
      title: "On codes correcting bidirectional limited-magnitude errors for flash memories",
      authors: "Myeongwoon Jeon, Jungwoo Lee",
      venue: "International Symposium on Information Theory and Its Applications (Honolulu, USA)",
      year: 2012,
      category: "intl-conference",
      tags: ["Flash Memory"]
    },
    {
      id: "c6",
      title: "Cell to cell interference mitigation techniques for flash memory",
      authors: "Myeongwoon Jeon, Jungwoo Lee",
      venue: "Non-volatile Memories Workshop (San Diego, USA)",
      year: 2013,
      category: "intl-conference",
      tags: ["Flash Memory"]
    },

    // 🌟 Domestic Conferences
    {
      id: "dc1",
      title: "엣지환경의 Qwen2.5-VL 비전인코더를 위한 출력동등성보존 RoPE 커널",
      authors: "Jihwan Park, Myeongwoon Jeon",
      venue: "2026 Korea Multimedia Society Fall Conference (Jeju, Korea)",
      year: 2026,
      category: "domestic-conference",
      tags: ["Best Paper Award", "Edge AI", "VLM"]
    },
    {
      id: "dc2",
      title: "이중 라우팅 기반 멀티모달 KV 캐시 압축 오버헤드 감소 기법",
      authors: "Chaejung Lim, Myeongwoon Jeon",
      venue: "2026 Korea Multimedia Society Fall Conference (Jeju, Korea)",
      year: 2026,
      category: "domestic-conference",
      tags: ["Excellence Award", "KV Cache", "Multimodal"]
    },
    {
      id: "dc3",
      title: "스토리지 기반 엣지 비전 언어 모델을 위한 객체 인지형 KV 그룹 선택 기법",
      authors: "Hyunwoo Kim, Myeongwoon Jeon",
      venue: "2026 Korea Multimedia Society Fall Conference, AI Special Session (Jeju, Korea)",
      year: 2026,
      category: "domestic-conference",
      tags: ["KV Cache", "Edge AI", "VLM", "Storage"]
    },

    // 🌟 US Patents
    {
      id: "pat1",
      title: "CONTROLLER, SEMICONDUCTOR MEMORY SYSTEM AND OPERATING METHOD THEREOF (US 11189350)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2021,
      category: "patent",
      link: "https://patents.google.com/patent/US11189350",
      tags: []
    },
    {
      id: "pat2",
      title: "Data storage device and operating method thereof (US 10916301)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2021,
      category: "patent",
      link: "https://patents.google.com/patent/US10916301",
      tags: []
    },
    {
      id: "pat3",
      title: "DATA STORAGE DEVICE AND OPERATING METHOD THEREOF INCLUDING READ ERROR CORRECTION (US 10001952)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2018,
      category: "patent",
      link: "https://patents.google.com/patent/US10001952",
      tags: []
    },
    {
      id: "pat4",
      title: "DATA STORAGE DEVICE AND OPERATING METHOD THEREOF (US 9741402)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2017,
      category: "patent",
      link: "https://patents.google.com/patent/US9741402",
      tags: []
    },
    {
      id: "pat5",
      title: "CONTROLLER, SEMICONDUCTOR MEMORY SYSTEM AND OPERATING METHOD THEREOF (US 9575833)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2017,
      category: "patent",
      link: "https://patents.google.com/patent/US9575833",
      tags: []
    },
    {
      id: "pat6",
      title: "DATA ENCODING METHOD FOR COMPRESSING DATA TO BE STORED, DATA STORAGE DEVICE WITH DATA ENCODER, AND OPERATING METHOD OF DATA STORAGE DEVICE (US 9473171)",
      authors: "Myeongwoon Jeon",
      venue: "US Patent",
      year: 2016,
      category: "patent",
      link: "https://patents.google.com/patent/US9473171",
      tags: []
    },
    {
      id: "pat7",
      title: "Data storage device and operating method thereof (US 9570189B1)",
      authors: "Jae Yoon Lee, Hyung Min Lee, Myeong Woon Jeon",
      venue: "US Patent",
      year: 2017,
      category: "patent",
      link: "https://patents.google.com/patent/US9570189B1",
      tags: []
    },
    {
      id: "pat8",
      title: "Operating method of memory system (US 10623025)",
      authors: "Hyung Min Lee, Jae Yoon Lee, Myeong Woon Jeon",
      venue: "US Patent",
      year: 2020,
      category: "patent",
      link: "https://patents.google.com/patent/US10623025",
      tags: []
    }
  ],
  members: [
    {
      id: "m1",
      name: "Prof. Myeongwoon Jeon",
      role: "Principal Investigator",
      image: "images/Professer_Jeon.png",
      bio: "Assistant Professor of Department of Computer Engineering/AI, Dong-A Univ.",
      email: "mwjeon@dau.ac.kr",
      links: {
        scholar: "#",
        linkedin: "#"
      },
      publicationIds: [
        "dc1", "dc2", "dc3",
        "j1", "j2", "j3", 
        "c1", "c2", "c3", "c4", "c5", "c6", 
        "pat1", "pat2", "pat3", "pat4", "pat5", "pat6", "pat7", "pat8"
      ],
      // 상세 정보
      education: [
        {
          degree: "Electrical Engineering and Computer Science Ph.D",
          institution: "Seoul National University",
          period: "2009 - 2014"
        },
        {
          degree: "Electrical Engineering and Computer Science M.S.",
          institution: "Seoul National University",
          period: "2007 - 2009"
        },
        {
          degree: "School of Electrical Engineering, B.S",
          institution: "Seoul National University",
          period: "2001 - 2007"
        }
      ],
      career: [
        {
          title: "Solidigm (formerly Intel)/ SK hynix America, California, US",
          organization: "Program Manager(Data center Engineering Group) / Director",
          period: "2023 - 2025"
        },
        {
          title: "SK hynix, Bundang",
          organization: "R&D Team Leader / NAND Solution Dev. Department",
          period: "2014 - 2023"
        },
        {
          title: "SK Inc., Seoul",
          organization: "Chairman’s office, Seoul, Korea",
          period: "2022"
        }
      ]
    },
    {
      id: "m2",
      name: "Hyunwoo Kim",
      role: "M.S. Student",
      image: "images/MSstudent_Kim.jpg",
      bio: "1st year M.S. Student Dong-A Univ.",
      email: "2671530@donga.ac.kr",
      publicationIds: ["dc3"]
    },
    {
      id: "m3",
      name: "Jihwan Park",
      role: "Undergraduate Researcher",
      image: "images/Researcher_Park.jpg",
      bio: "4th-year, Electronic Eng. Dong-A Univ.",
      email: ".",
      publicationIds: ["dc1"]
    },
    {
      id: "m4",
      name: "Chaejung Lim",
      role: "Undergraduate Researcher",
      shortIntro: "좋은 연구자가 되기 위해 최선을 다하겠습니다.",
      image: "images/Researcher_Lim.jpg",
      bio: "3rd-year, AI. Dong-A Univ.",
      email: "a01042920043@gmail.com",
      publicationIds: ["dc2"]
    },
    {
      id: "m5",
      name: "HyeonA Jeon",
      role: "Undergraduate Researcher",
      image: "images/Researcher_Jeon.jpg",
      bio: "3rd-year, AI. Dong-A Univ.",
      email: "2443636@donga.ac.kr",
      publicationIds: ["p1"]
    }
  ],
  projects: [
    {
      id: "sw-ax-fault-tolerant-robot",
      title: "Fault-Tolerant 제어 기반 분산 임베디드 Physical AI 로봇 시스템 연구",
      description: "로봇팔 기반 분산 임베디드 시스템(Jetson, MCU)에서 비전 AI와 VLA(Vision-Language-Action)를 활용해 액추에이터 고장을 인지하고, 작업 맥락을 해석해 제어를 재구성하는 통합형 fault-tolerant Physical AI 로봇 시스템을 연구했습니다.",
      image: "images/news/2026-ai-innovation-week-future-day.jpg",
      status: "completed",
      program: "동아대학교 SW중심대학사업 산학협력 AX R&D 프로젝트",
      period: "2026.05 – 2026.10",
      tags: ["Physical AI", "Fault-Tolerant Control", "VLA", "Embedded Systems", "Robot Arm"],
      memberIds: ["m5", "m4", "m3"],
      background: "최근 로봇 기술은 단순 자동화를 넘어 환경을 이해하고 상황에 맞게 행동을 결정하는 Physical AI로 발전하고 있음. 특히 Vision-Language-Action(VLA) 기반 모델은 시각 정보와 작업 맥락을 통합하여 로봇의 행동을 결정하는 새로운 접근 방식으로 주목받고 있음. 이와 함께 휴머노이드 및 서비스 로봇과 같이 다수의 액추에이터와 센서를 포함하는 복잡한 로봇 시스템이 확산되면서, 일부 구성 요소의 고장 상황에서도 안정적으로 동작할 수 있는 fault-tolerant 제어 기술의 중요성이 증가하고 있음.\n\n그러나 기존 fault-tolerant 제어는 저수준 센서 기반 이상 탐지 및 보상에 집중되어 있어 작업 맥락을 반영한 유연한 대응에 한계가 있음. 또한 로봇 시스템은 GPU 기반 AI 보드와 MCU 기반 제어 보드가 결합된 분산 임베디드 구조로 구성되지만, 고장 인지부터 판단, 제어 재구성까지를 통합한 구조는 부족한 상황임. 특히 실제 산업 현장에서는 전력과 연산 자원이 제한되므로, 고성능 인지와 실시간 제어를 동시에 만족시키는 저전력·고효율 설계가 중요한 요구사항으로 부각되고 있음.\n\n따라서 비전 및 VLA 기반 인지와 fault-tolerant 제어를 결합하고, 이를 분산 임베디드 환경에서 통합하는 Physical AI 로봇 제어 프레임워크의 개발이 필요함.",
      objective: "로봇팔 기반 시스템에서 분산 임베디드 구조와 비전 AI 및 VLA를 활용하여 액추에이터 고장 상황을 인지하고, 작업 맥락을 이해하며, 이를 기반으로 제어를 재구성하는 통합형 fault-tolerant Physical AI 로봇 시스템을 구현함.\n\n기존의 저수준 센서 기반 고장 대응을 넘어, 시각 정보와 작업 의도를 통합적으로 이해하는 인지–판단–제어 통합 폐루프 구조를 구현함. 또한 엣지 환경에서의 저전력·고효율 연산을 고려하여, 고성능 AI 처리와 실시간 제어를 분산 배치하는 구조를 설계함.",
      tasks: [
        "분산 임베디드 환경에서 각 노드(Jetson, MCU 등)의 역할 기반 연산 분산 및 통신 구조 설계",
        "액추에이터 및 센서 상태 기반의 저수준 fault detection 기법 개발",
        "임베디드 비전 AI를 활용한 작업 상태 및 환경 기반 고장 인지 (context-aware fault detection)",
        "VLA 기반의 작업 맥락 이해 및 고장 상황 해석 (task-aware fault reasoning)",
        "고장 및 작업 맥락을 반영한 제어 재구성(Control Reconfiguration) 및 적응형 제어 알고리즘 개발",
        "비전 인지, VLA 기반 판단, 제어 재구성으로 이어지는 폐루프 통합 구조 구현",
        "저전력 엣지 AI 환경에서의 연산 최적화 및 에너지 효율 기반 시스템 설계",
        "실제 로봇팔 및 다수 임베디드 보드를 활용한 실증 및 성능 평가"
      ],
      impact: "본 과제 수행을 통해 고장 상황에서도 작업 수행이 가능한 고신뢰성 로봇 제어 기술과 분산 임베디드 기반 Physical AI 시스템 설계 역량을 확보함. 비전 및 VLA 기반 작업 이해를 통해 고장을 작업 맥락에서 해석·대응함으로써 기존 대비 높은 자율성과 유연성을 제공함. 또한 지역 제조업의 자동화 및 스마트화를 지원하고, 설비 고장에 따른 생산 중단 최소화와 운영 효율 향상에 기여함.\n\n아울러 학부생 중심의 실증형 연구를 통해 로봇, 임베디드, AI 융합 역량을 갖춘 실무형 인재를 양성하고, 산학 협력 및 기술 확산 기반을 마련함.",
      relatedNewsIds: ["2026-ai-innovation-week-future-day"]
    }
  ],
  news: [
    {
      id: "2026-ieee-access-psd",
      date: "2026-11-27",
      type: "paper",
      content: "Prof. Myeongwoon Jeon's paper on programmable state distribution for NAND flash memory was published in IEEE Access",
      description: "전명운 교수님의 논문이 IEEE Access에 게재되었습니다.\n\n논문 제목: Programmable State Distribution: Reliability-Oriented Distribution Shaping for High-Level NAND Flash Memory\n게재: IEEE Access, vol. 14, pp. 186403–186411 (2026.11.27 온라인 게재)\n\n셀당 저장 비트 수가 늘어날수록 NAND 플래시의 상태별 신뢰도 차이가 커지는 문제에 대해, 컨트롤러에서 상태 점유 분포를 신뢰도 설계 변수로 다루는 PSD(Programmable State Distribution) 기법을 제안했습니다. 32-state PLC 리텐션 모델 실험에서 균일 분포 대비 RBER 지표를 약 42.6% 줄였습니다.",
      link: "https://doi.org/10.1109/ACCESS.2026.3757895"
    },
    {
      id: "2026-ai-innovation-week-future-day",
      date: "2026-11-03",
      type: "award",
      content: "HyeonA Jeon, Jihwan Park, and Chaejung Lim received the Excellence Award at Dong-A University AI Innovation Week Future Day",
      description: "2026 동아대학교 AI Innovation Week Future Day에서 우수상을 수상했습니다.\n\n과제명: Fault-Tolerant 제어 기반 임베디드 Physical AI 로봇 시스템 연구\n참여: 전현아, 박지환, 임채정\n일시: 2026년 11월 3일(화)",
      image: "images/news/2026-ai-innovation-week-future-day.jpg"
    },
    {
      id: "kmms2026-best-paper",
      date: "2026-11-20",
      type: "award",
      content: "Jihwan Park and Prof. Myeongwoon Jeon received the Best Paper Award (NIA) at the 2026 KMMS Fall Conference",
      description: "2026년도 한국멀티미디어학회 추계학술발표대회에서 발표한 논문이 연구 내용이 독창적이고 ICT 분야 발전에 기여한 우수한 논문으로 선정되어, 한국지능정보사회진흥원(NIA) 원장 명의의 우수논문상(Best Paper Award)을 수상했습니다.\n\n논문 제목: 엣지환경의 Qwen2.5-VL 비전인코더를 위한 출력동등성보존 RoPE 커널\n저자: 박지환, 전명운 (동아대학교)\n학회: 2026 한국멀티미디어학회 추계학술발표대회 (제주대학교 아라컨벤션홀, 2026.11.19–21)",
      image: "images/news/kmms2026-best-paper.jpg"
    },
    {
      id: "kmms2026-excellence-award",
      date: "2026-11-20",
      type: "award",
      content: "Chaejung Lim and Prof. Myeongwoon Jeon received the Excellence Award at the 2026 KMMS Fall Conference",
      description: "2026 한국멀티미디어학회 추계학술발표대회에서 우수상을 수상했습니다.\n\n논문 제목: 이중 라우팅 기반 멀티모달 KV 캐시 압축 오버헤드 감소 기법\n저자: 임채정, 전명운 (동아대학교)\n학회: 2026 한국멀티미디어학회 추계학술발표대회 (제주대학교 아라컨벤션홀, 2026.11.19–21)",
      image: "images/news/kmms2026-excellence-award.jpg"
    },
    {
      id: "kmms2026-ai-session",
      date: "2026-11-20",
      type: "paper",
      content: "Hyunwoo Kim presented a paper at the AI Special Session of the 2026 KMMS Fall Conference",
      description: "2026 한국멀티미디어학회 추계학술발표대회 인공지능 연구회 특별세션에서 논문을 발표했습니다.\n\n논문 제목: 스토리지 기반 엣지 비전 언어 모델을 위한 객체 인지형 KV 그룹 선택 기법\n저자: 김현우, 전명운 (동아대학교)\n세션: 인공지능 연구회 특별세션 (2026.11.20 15:00–16:50)\n장소: 제주대학교 아라컨벤션홀 세미나실Ⅱ"
    }
  ],
  contact: {
    address: "부산광역시 사하구 낙동대로550번길 37(하단동) 동아대학교 승학캠퍼스 공대5호관 S06-627",
    email: "mwjeon@dau.ac.kr",
    phone: "+82 10-8628-2344",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1372.1734817161957!2d128.96765523132188!3d35.116774320740646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3568c25d14c1764f%3A0x9f345b4d72a391e7!2z64-Z7JWE64yA7ZWZ6rWQIOyKue2Vmey6oO2NvOyKpA!5e0!3m2!1sko!2skr!4v1774276862427!5m2!1sko!2skr"
  }
};
