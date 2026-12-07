'use client';

import { useLanguage } from '../utils/language';
import { formatText } from '../utils/format';

const workContent = {
  ko: {
    title: 'Work',
    cplabs: {
      title: 'CPLABS',
      period: '2023s – 현재',
      role: 'CTO / R&D Director',
      website: 'https://cplabs.io',
      web2x: 'https://cplabs.io/blockchain/web2x',
      daepa: 'https://daepa.ai',
      patents: '320+ 블록체인 특허 보유',
      description: 'Coinplug에서 CPLABS로 전환된 이후 Web3 플랫폼 아키텍처 설계, DID/SSI 기술 개발, 블록체인 특허 기반 서비스 기획을 총괄하고 있습니다. 주요 프로젝트로는 <strong>Metadium</strong> (블록체인 기반 자기주권 신원 인프라), <strong>Wemix</strong> (게임 중심 Web3 플랫폼) 등의 기술 아키텍처를 리딩했습니다. 현재는 <strong>대파(Daepa)</strong> AI 연애 트레이닝 서비스를 주력으로 개발하고 있습니다. 대파는 AI를 기반으로 다양한 연애 상황을 미리 연습하고, 캐릭터와 함께하는 상황별 대화 미션을 통해 연애 센스를 높일 수 있는 개인 맞춤형 연애 트레이닝 서비스입니다. 원래 "대화 파트너"라는 의미로 시작된 서비스로, 현재는 AI 연애 트레이너로 사용자의 연애 대화력을 높이고 있으며, 앞으로는 진짜 파트너와의 인연까지 연결할 수 있도록 발전해 나갈 계획입니다. 또한 MLFF(말레이시아 자유통행) 기술 리뷰 및 PoC도 진행하고 있습니다.',
      highlights: [
        'Web3 플랫폼 아키텍처 설계 및 리딩',
        'DID/SSI 기술 개발',
        'Metadium, Wemix 등 주요 프로젝트 기술 아키텍처',
        '<strong>대파(Daepa)</strong> AI 연애 트레이닝 서비스 개발 (주력) - AI 기반 연애 상황 연습, 캐릭터와 함께하는 상황별 대화 미션, 개인 맞춤형 연애 트레이닝',
        'MLFF(말레이시아 자유통행) 기술 리뷰 및 PoC',
      ],
    },
    coinplug: {
      title: 'Coinplug',
      period: '2014 – 2023',
      role: 'CTO',
      website: 'https://cplabs.io',
      patents: '320+ 블록체인 특허 보유',
      description: '블록체인 인증·지불·문서 검증 서비스 개발을 리딩했습니다. 320+ 블록체인 특허 기술을 기반으로 플랫폼을 구축했으며, 국내 최초 DID/블록체인 상용화 사례를 다수 개발했습니다. 2023년 CPLABS로 전환되었습니다.',
      highlights: [
        '블록체인 인증·지불·문서 검증 서비스 개발',
        '320+ 블록체인 특허 기술 기반 플랫폼 구축',
        '국내 최초 DID/블록체인 상용화 사례 다수',
        'MYKEEPiN (DID 솔루션), METAPASS (모바일 사원증) 개발',
        'Web3 플랫폼 아키텍처 설계 및 리딩',
        'DID/SSI 기술 개발',
      ],
    },
    metadium: {
      title: 'Metadium',
      period: '2017 – 현재',
      role: 'CTO',
      website: 'https://metadium.com',
      medium: 'https://medium.com/metadium',
      description: '블록체인 기반 자기주권 신원(Self-Sovereign Identity, SSI) 인프라 구축, DID 프로토콜 구조 확립, 아이덴티티 생태계 확장',
      highlights: [
        '블록체인 기반 SSI 인프라 구축',
        'DID 프로토콜 구조 설계 및 확립',
        '아이덴티티 생태계 확장',
        '탈중앙화 신원 관리 플랫폼 개발',
      ],
    },
    samsung: {
      title: 'Samsung Electronics',
      period: '2005 – 2007',
      role: 'Senior Engineer, Telecommunication R&D Centre',
      website: 'https://www.samsung.com',
      description: '삼성전자 통신연구소에서 통신/무선 네트워크 연구개발을 담당했습니다. 프로토콜, 보안, 네트워크 스택 연구를 통해 차세대 통신 기술의 기반을 마련했습니다.',
      highlights: [
        '통신/무선 네트워크 연구개발',
        '프로토콜 설계 및 최적화',
        '네트워크 보안 연구',
        '네트워크 스택 개발',
      ],
    },
    readingTown: {
      title: 'Reading Town Learning Centre',
      period: '2010 – 2014',
      role: 'Regional Manager / IT Lead',
      website: 'https://www.readingtown.com',
      description: '메트로 밴쿠버 지역 12개 지점의 네트워크 인프라를 구축하고 운영했습니다. 중소형 조직의 컴퓨터, 서버, 네트워크 지원을 총괄하며 실무 IT 관리 경험을 쌓았습니다.',
      highlights: [
        '메트로 밴쿠버 12개 지점 네트워크 인프라 구축',
        'IT 인프라 운영 및 관리',
        '컴퓨터·서버·네트워크 지원',
        '중소형 조직 IT 리더십',
      ],
    },
  },
  en: {
    title: 'Work',
    cplabs: {
      title: 'CPLABS',
      period: '2023s – Present',
      role: 'CTO / R&D Director',
      website: 'https://cplabs.io',
      web2x: 'https://cplabs.io/blockchain/web2x',
      daepa: 'https://daepa.ai',
      patents: '320+ blockchain patents',
      description: 'After transitioning from Coinplug to CPLABS, I lead Web3 platform architecture design, DID/SSI technology development, and blockchain patent-based service planning. I have led the technical architecture for major projects including <strong>Metadium</strong> (blockchain-based self-sovereign identity infrastructure) and <strong>Wemix</strong> (game-centric Web3 platform). Currently, I am focusing on developing <strong>Daepa</strong>, an AI-powered dating training service. Daepa helps users practice various dating scenarios in advance using AI, and improve their dating communication skills through character-based situational conversation missions. Originally started as a "conversation partner" service, Daepa now serves as an AI dating trainer to enhance users\' dating conversation skills, with plans to evolve into connecting users with real partners in the future. I am also working on MLFF (Malaysia Free Flow) technology review and PoC.',
      highlights: [
        'Web3 platform architecture design and leadership',
        'DID/SSI technology development',
        'Technical architecture for major projects (Metadium, Wemix)',
        '<strong>Daepa</strong> AI dating training service development (Main focus) - AI-based dating scenario practice, character-based situational conversation missions, personalized dating training',
        'MLFF (Malaysia Free Flow) technology review and PoC',
      ],
    },
    coinplug: {
      title: 'Coinplug',
      period: '2014 – 2023',
      role: 'CTO',
      website: 'https://cplabs.io',
      patents: '320+ blockchain patents',
      description: 'Led blockchain authentication, payment, and document verification services development. Built a platform based on 320+ blockchain patents and developed multiple first-in-Korea DID/blockchain commercialization cases. Transitioned to CPLABS in 2023.',
      highlights: [
        'Blockchain authentication, payment, and document verification services',
        'Platform built on 320+ blockchain patents',
        'Multiple first-in-Korea DID/blockchain commercialization cases',
        'MYKEEPiN (DID solution), METAPASS (mobile employee ID) development',
        'Web3 platform architecture design and leadership',
        'DID/SSI technology development',
      ],
    },
    metadium: {
      title: 'Metadium',
      period: '2017 – Present',
      role: 'CTO',
      website: 'https://metadium.com',
      medium: 'https://medium.com/metadium',
      description: 'Built blockchain-based Self-Sovereign Identity (SSI) infrastructure, established DID protocol structure, expanded identity ecosystem',
      highlights: [
        'Blockchain-based SSI infrastructure development',
        'DID protocol structure design and establishment',
        'Identity ecosystem expansion',
        'Decentralized identity management platform development',
      ],
    },
    samsung: {
      title: 'Samsung Electronics',
      period: '2005 – 2007',
      role: 'Senior Engineer, Telecommunication R&D Centre',
      website: 'https://www.samsung.com',
      description: 'Led telecommunications and wireless network R&D at Samsung Electronics Telecommunication R&D Centre. Conducted research on protocols, security, and network stacks, laying the foundation for next-generation communication technologies.',
      highlights: [
        'Telecommunications/wireless network R&D',
        'Protocol design and optimization',
        'Network security research',
        'Network stack development',
      ],
    },
    readingTown: {
      title: 'Reading Town Learning Centre',
      period: '2010 – 2014',
      role: 'Regional Manager / IT Lead',
      website: 'https://www.readingtown.com',
      description: 'Built and operated network infrastructure for 12 Metro Vancouver branches. Managed IT support for computers, servers, and networks for small-to-medium organizations, gaining hands-on IT management experience.',
      highlights: [
        'Network infrastructure for 12 Metro Vancouver branches',
        'IT infrastructure operations and management',
        'Computer, server, and network support',
        'IT leadership for small-to-medium organizations',
      ],
    },
  },
};

export default function WorkContent() {
  const [lang] = useLanguage();

  const t = workContent[lang];

  const renderWorkSection = (work: any, key: string) => {
    return (
      <section key={key} className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">{work.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{work.period}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{work.role}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            {work.website && (
              <a 
                href={work.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Website →
              </a>
            )}
            {work.medium && (
              <a 
                href={work.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Medium →
              </a>
            )}
            {work.web2x && (
              <a 
                href={work.web2x}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                Web2X →
              </a>
            )}
            {work.daepa && (
              <a 
                href={work.daepa}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-semibold"
              >
                Daepa →
              </a>
            )}
          </div>
        </div>
        
        <p 
          className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatText(work.description) }}
        />
        
          {work.patents && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {work.patents}
            </p>
            {(key === 'cplabs' || key === 'coinplug') && (
              <a 
                href="https://patents.google.com/?q=COINPLUG&assignee=Coinplug"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                {lang === 'ko' ? '→ 특허 검색 (Google Patents)' : '→ Search Patents (Google Patents)'}
              </a>
            )}
          </div>
        )}
        
        {work.highlights && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              {lang === 'ko' ? '주요 성과' : 'Key Achievements'}
            </h3>
            <ul className="space-y-2">
              {work.highlights.map((highlight: string, idx: number) => (
                <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start">
                  <span className="mr-2 text-gray-400">•</span>
                  <span dangerouslySetInnerHTML={{ __html: formatText(highlight) }} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="container-narrow py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">{t.title}</h1>
      
      <div className="space-y-8">
        {renderWorkSection(t.cplabs, 'cplabs')}
        {renderWorkSection(t.coinplug, 'coinplug')}
        {renderWorkSection(t.metadium, 'metadium')}
        {renderWorkSection(t.samsung, 'samsung')}
        {renderWorkSection(t.readingTown, 'readingTown')}
      </div>
    </div>
  );
}

