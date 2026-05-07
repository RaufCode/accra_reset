import type {
  AgendaItem,
  DiagnosisItem,
  EnablerItem,
  FooterDocumentLink,
  HeroContent,
  JourneyNode,
  LongFormSection,
  NavItem,
  PersonCard,
  QuoteBlock,
  SphereItem,
} from '~/types/accra'

const navigation: NavItem[] = [
  { label: 'The Accra Reset', to: '/the-accra-reset' },
  { label: 'Why Now', to: '/why-now' },
  { label: 'What We Are Building', to: '/what-are-we-building' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'The Journey', to: '/the-journey' },
  { label: 'Governance and Partners', to: '/governance-and-partners' },
]

const homepageHero: HeroContent = {
  eyebrow: 'The Chancery of the Accra Reset',
  title: 'Sovereignty Is Not a Slogan. It Is a Discipline of Delivery.',
  subtitle:
    'The Accra Reset is a Head-of-State-anchored initiative to rebuild global development cooperation around practical sovereignty, execution capacity, and shared prosperity in the Global South and beyond.',
  image: '/Addis_images/img_bg.jpg',
  primaryCta: {
    label: 'Understand the Reset',
    to: '/the-accra-reset',
    tone: 'primary',
  },
  secondaryCta: {
    label: 'Read the Davos Statement',
    to: '/DAVOS/2026',
    tone: 'secondary',
  },
}

const diagnosisItems: DiagnosisItem[] = [
  {
    icon: 'shield',
    title: 'Geopolitical Vulnerability',
    summary:
      'Exposure to external shocks without the institutional buffers or bargaining power to absorb them. Most of the Global South negotiates from a position of structural disadvantage.',
  },
  {
    icon: 'chain',
    title: 'Donor Dependence',
    summary:
      'Reliance on volatile external grants to fund core public functions. This is not a financial problem alone. It is a sovereignty problem with a financial face.',
  },
  {
    icon: 'scales',
    title: 'Geostrategic Marginalisation',
    summary:
      'Limited influence over the rules, standards, and instruments that govern global trade, investment, and development. Countries remain shaped by systems they had no hand in designing.',
  },
]

const welcomeQuote: QuoteBlock = {
  quote:
    'The Accra Reset transcends coalitions, campaigns, and donor platforms. It is an operating system for sovereignty in the new world.',
  attribution: 'The Accra Reset Charter',
}

const resetAgenda: AgendaItem[] = [
  {
    icon: 'globe',
    title: 'Sovereignty as Practice',
    summary:
      'The Reset translates a contested political concept into a measurable discipline covering negotiation capacity, execution systems, and coalition-building. Sovereignty that cannot be practised is sovereignty in name only.',
    to: '/how-it-works',
  },
  {
    icon: 'hexagon',
    title: 'Sovereign Prosperity Spheres',
    summary:
      'Minimally viable geo-economic platforms where neighbouring states coordinate policy, finance, and production to unlock cross-border value chains. The Great Lakes and the Nile Basin are where this begins.',
    to: '/what-are-we-building',
  },
  {
    icon: 'compass',
    title: 'The North-South Dialogues',
    summary:
      'A focused plurilateral process where Global South and Global North partners move beyond declarations to concrete joint action on health governance, critical minerals, skills mobility, and digital infrastructure.',
    to: '/what-are-we-building',
  },
  {
    icon: 'ledger',
    title: 'Execution as Accountability',
    summary:
      'The Reset operates a public Action Ledger. Commitments made in high-level convenings are tracked against delivery milestones. The vocabulary of ambition must be redeemed in the currency of outcomes.',
    to: '/governance-and-partners',
  },
]

const guardians: PersonCard[] = [
  {
    name: 'H.E. Olusegun Obasanjo',
    role: 'Former President, Federal Republic of Nigeria',
    image: '/new-ui/guardians/olusegun-obasanjo.png',
  },
  {
    name: 'H.E. Ellen Johnson-Sirleaf',
    role: 'Former President, Republic of Liberia',
    image: '/new-ui/guardians/ellen-johnson-sirleaf.png',
  },
  {
    name: 'H.E. Joyce Banda',
    role: 'Former President, Republic of Malawi',
    image: '/new-ui/guardians/joyce-banda.png',
  },
  {
    name: 'H.E. Ameenah Gurib-Fakim',
    role: 'Former President, Republic of Mauritius',
    image: '/new-ui/guardians/ameenah-gurib-fakim.png',
  },
  {
    name: 'H.E. Jakaya Mrisho Kikwete',
    role: 'Former President, United Republic of Tanzania',
    image: '/new-ui/guardians/jakaya-kikwete.png',
  },
  {
    name: 'Rt. Hon. Helen Clark',
    role: 'Former Prime Minister, New Zealand',
    image: '/new-ui/guardians/helen-clark.png',
  },
  {
    name: 'H.E. John Agyekum Kufuor',
    role: 'Former President, Republic of Ghana',
    image: '/new-ui/guardians/john-kufuor.png',
  },
  {
    name: 'H.E. Catherine Samba-Panza',
    role: 'Former President, Central African Republic',
    image: '/new-ui/guardians/catherine-samba-panza.png',
  },
]

const homepageJourney: JourneyNode[] = [
  {
    date: 'August 2025',
    location: 'Accra, Ghana',
    title: 'Africa Health Sovereignty Summit',
    summary:
      'The founding convening. President Mahama brought together Heads of State, WHO representatives, African development institutions, and private sector leaders around a shared diagnosis: health sovereignty requires structural reform, not incremental funding.',
  },
  {
    date: 'September 2025',
    location: 'New York, USA',
    title: '80th United Nations General Assembly',
    summary:
      'The Accra Reset was unveiled on the sidelines of UNGA 80. The Presidential Council and Guardians’ Circle were formally announced. The initiative crossed from aspiration into institution.',
  },
  {
    date: 'January 2026',
    location: 'Davos, Switzerland',
    title: 'World Economic Forum Annual Meeting',
    summary:
      'The Club of Accra hosted its most high-profile convening to date, soft-launched OCTagon-Health, formally convened the GHAG panel, and announced the North-South Dialogues.',
  },
  {
    date: 'February 2026',
    location: 'Addis Ababa, Ethiopia',
    title: 'Addis Reckoning',
    summary:
      'A strategically dense AU Summit side event that launched the sovereign financing facility, the Global Digital Skills Passport roadmap, and the Sovereign Negotiators Network.',
  },
]

const accraResetHero: HeroContent = {
  eyebrow: 'Authoritative Self-Description',
  title: 'The Accra Reset',
  subtitle:
    'A Head-of-State-anchored movement to reframe development cooperation around practical sovereignty, execution capacity, and shared prosperity.',
  image: '/new-ui-images/sovereignty-logic/hero.jpg',
}

const accraOrigins: LongFormSection = {
  label: 'How It Began',
  title: 'An initiative born from a structural reckoning, not a branding exercise.',
  body: [
    'The Accra Reset did not emerge from a ministerial committee or a foundation strategy retreat. It grew from a specific reckoning: that Africa’s health sovereignty crisis had exposed a deeper structural problem. The continent’s ability to produce, procure, and deploy medical goods, negotiate on its own terms, and build systems that outlast any single funding cycle had been chronically underinvested.',
    'President John Dramani Mahama of Ghana, drawing on Ghana’s longstanding tradition in development diplomacy and its centrality to the AU’s health sovereignty agenda, convened the Africa Health Sovereignty Summit in Accra in August 2025. What began as a sectoral convening became the founding moment of a wider doctrine.',
    'That doctrine builds on a lineage: the Accra Health Sovereignty Movement, the AU Domestic Financing Agenda, the Bridgetown climate and finance initiatives, the Nairobi Declaration, and Global South calls for a new international financial architecture. Where those efforts remained segmented by sector or institution, the Accra Reset seeks to weave them together around one organising concept: multidimensional sovereignty.',
  ],
}

const tripleDependencyExtended: DiagnosisItem[] = [
  {
    icon: '01',
    title: 'Geopolitical Vulnerability',
    summary:
      'When a supply chain disruption, a commodity price shock, or a geopolitical realignment in a distant capital can destabilise an entire country’s public finances, that country is not sovereign in any meaningful economic sense.',
  },
  {
    icon: '02',
    title: 'Donor Dependence',
    summary:
      'External development assistance has funded essential public functions in ways that, over decades, have substituted for rather than built the domestic capacities required to sustain them.',
  },
  {
    icon: '03',
    title: 'Geostrategic Marginalisation',
    summary:
      'Marginalisation from rule-making is not merely an equity problem. It is a compounding disadvantage that narrows policy space for every subsequent generation.',
  },
]

const differentiators: LongFormSection = {
  label: 'What Differentiates the Accra Reset',
  title: 'A theory of sovereignty made operational.',
  body: [
    'The landscape of Global South reform initiatives is crowded. The Accra Reset does not claim to have discovered the problem. What it claims, and what it is accountable for demonstrating, is a distinctive approach to the solution.',
    'The distinguishing feature is the insistence on sovereignty in practice. Sovereignty in the political vocabulary of development has become hollowed out: invoked in communiques, honoured in frameworks, rarely embedded in the operational design of the programmes that follow.',
    'The Accra Reset takes sovereignty and builds a systemic discipline around it: one with measurable benchmarks, specific institutional instruments, and a theory of change that connects country-level capacity to global-order reform.',
  ],
}

const benchmarkCards = [
  'Domestic resource sovereignty',
  'Employment and productivity transformation',
  'Negotiation outcomes',
  'Sovereignty system-building',
]

const theoryOfChange: QuoteBlock = {
  quote:
    'Country-led development, bolstered by regional alliances, can unlock massive and equitable prosperity worldwide if the practice of development is liberated from small cohorts of specialists into the mainstream of social change at all levels.',
  attribution: 'Accra Reset Theory of Change',
}

const whyNowHero: HeroContent = {
  eyebrow: 'Systemic Inflection Point',
  title: 'The Old Architecture Is Failing. The Moment Demands Something Different.',
  subtitle:
    'The global development system is not in need of incremental repair. It is confronting a structural inflection that incremental reform cannot address.',
  image: '/images/UI-BG.jpg',
}

const whyNowSections: LongFormSection[] = [
  {
    title: 'Aid Stress',
    body: [
      'Official Development Assistance is under pressure from multiple directions simultaneously. Donor governments face domestic fiscal constraints. Political coalitions that sustained ODA commitments are fragmenting. The proportion of aid tied to strategic bilateral objectives rather than recipient-country priorities is rising.',
      'The consequence for recipient governments is not merely a financing gap. It is a planning crisis. Budget cycles, programme continuity, and staffing decisions calibrated to predictable aid flows are being disrupted by withdrawals and redirections that arrive with short notice and no structural alternative in place.',
    ],
  },
  {
    title: 'Multilateral Fracture',
    body: [
      'The institutions designed to arbitrate disputes, coordinate financing, and maintain the rule-based order are under acute stress. The WTO dispute mechanism has been effectively suspended. The UN Security Council is deadlocked. The Bretton Woods institutions are being challenged by alternative financing architectures without a coherent framework for interaction.',
      'Fragmentation is not inherently catastrophic. New coalitions and instruments can fill some of the space that eroding universal institutions leave behind. But fragmentation without coordination is simply a different kind of disorder.',
    ],
  },
  {
    title: 'Security-Economics Shift',
    body: [
      'Critical minerals, health systems, digital identity, payment systems, and data governance now sit simultaneously in the category of development assets and strategic national security infrastructure. For the Global South, this convergence creates both leverage and exposure.',
      'Opportunity emerges only when countries have the negotiating capacity and institutional coherence to convert strategic relevance into better terms, stronger systems, and more durable policy space.',
    ],
  },
  {
    title: 'Why Sovereignty Matters',
    body: [
      'Countries that have invested in their capacity to define their own priorities, negotiate their own terms, and implement their own plans are better positioned to navigate the current period than those that have not. This is not an ideological claim. It is an empirical one.',
      'Sovereignty in this sense is not a posture of defiance toward international institutions. It is the precondition for engaging them productively. The Accra Reset is committed to changing that balance through instruments that build the missing capacities.',
    ],
  },
]

const whatWeAreBuildingHero: HeroContent = {
  eyebrow: 'Delivery Architecture',
  title: 'From Ambition to Execution: What the Accra Reset Is Actually Delivering',
  subtitle:
    'The Reset is organised around Sovereign Prosperity Spheres, flagship technical enablers, and the North-South Dialogues as the operating architecture for turning political commitments into joint action.',
  image: '/new-ui-images/figma/what-building-hero.jpg',
}

const prosperitySpheres: SphereItem[] = [
  {
    name: 'Great Lakes Platform',
    anchor: 'Geographical anchor: Democratic Republic of Congo, Kenya, and neighbouring states',
    champion: 'Presidential champion: H.E. Felix Tshisekedi, President of the Democratic Republic of Congo',
    summary: [
      'The Great Lakes sits atop one of the most consequential concentrations of critical minerals on the planet. Yet the value extracted from the region remains overwhelmingly captured abroad.',
      'The platform directs the Reset framework toward health-enabled regional manufacturing, critical minerals processing and value addition at source, and skills mobility across the regional border system.',
      'It proceeds on a specific premise: shared economic platforms create shared incentives, and shared incentives alter the political calculus of conflict more durably than external mediation alone.',
    ],
  },
  {
    name: 'Nile Basin Platform',
    anchor: 'Geographical anchor: Egypt and Nile-Red Sea corridor states',
    champion: 'Presidential champion: H.E. Abdel Fattah El-Sisi, President of the Arab Republic of Egypt',
    summary: [
      'The Nile Basin platform approaches one of the world’s most layered regional relationships through the lens of shared economic opportunity rather than competing sovereign claims.',
      'Its focus is health-industrial capability anchored in Egypt’s existing industrial base, together with the skills mobility and market integration required to sustain and scale it.',
      'The food-energy-water nexus is treated not as a set of separate sectors but as interdependent systems requiring co-investment and co-governance.',
    ],
  },
  {
    name: 'Niger-Sahel Nexus',
    anchor: 'Geographical anchor: West Africa and the wider Sahel corridor',
    champion: 'Presidential custodians: H.E. Bola Ahmed Tinubu and H.E. Faure Essozimna Gnassingbe',
    summary: [
      'The Niger Basin-Sahel Nexus carries the Reset’s most complex mandate: integrating peace and economic transformation in a zone where both deficits are acute and mutually reinforcing.',
      'The platform pursues minerals-industrialisation corridors, cross-border agricultural value chains, and digital infrastructure investments able to reduce the economic precarity that fuels insecurity.',
    ],
  },
]

const enablers: EnablerItem[] = [
  {
    icon: 'octagon',
    title: 'OCTagon',
    summary:
      'One Compact Template for Aligning the Global Order with the National Interest. A flagship dealmaking suite that brings together the Negotiator Corps, the Virtual Dealroom-in-a-Box, the Sovereignty Trajectory Score, and a trusted intelligence-sharing hub.',
    to: '/how-it-works',
  },
  {
    icon: 'negotiators',
    title: 'The Global Union of Negotiators for Sovereignty',
    summary:
      'Called TopGuns in its public-facing register, GUNS is a credentialing and practice consortium anchored by partner schools across Africa, Asia, and the Pacific, with a secure peer network for live sovereign negotiations.',
    to: '/how-it-works',
  },
  {
    icon: 'passport',
    title: 'The Global Digital Skills Passport',
    summary:
      'A practical instrument that links trusted digital identity to credential verification and labour-market opportunity, making the free movement of skilled professionals economically workable across African borders.',
    to: '/how-it-works',
  },
  {
    icon: 'dialogue',
    title: 'The North-South Dialogues',
    summary:
      'A focused plurilateral process co-convened with major Global North partners across critical minerals, industrial AI, skills mobility, and health systems transformation, each producing joint action dossiers with real timelines.',
    to: '/the-journey',
  },
]

const howItWorksHero: HeroContent = {
  eyebrow: 'Operating Mechanisms',
  title: 'How the Accra Reset Translates Conviction into Consequence',
  subtitle:
    'The Reset is designed around closing the distance between political conviction and institutional consequence through a practical architecture of capacity, discipline, and aligned coalitions.',
  image: '/new-ui-images/how-it-works/hero.jpg',
}

const sovereigntyLogicDimensions: DiagnosisItem[] = [
  {
    icon: 'negotiation',
    title: 'Negotiation Capacity',
    summary:
      'The ability to engage counterparties in high-stakes agreements from a position of informed self-interest, with the technical depth and institutional memory to hold terms across political cycles.',
  },
  {
    icon: 'execution',
    title: 'Execution Discipline',
    summary:
      'The translation of agreed policy into on-the-ground delivery, with governance systems sufficient to maintain quality, accountability, and adaptability.',
  },
  {
    icon: 'coalition',
    title: 'Coalition Alignment',
    summary:
      'The ability to bring private sector, civil society, and institutional actors into coherent delivery arrangements without surrendering strategic control.',
  },
]

const programmaticBuckets = [
  {
    title: 'Thought Leadership',
    text: 'Generating the analytical work, narratives, and intellectual frameworks for a new development paradigm, led by the Global College of Advisors and institutional affiliates.',
  },
  {
    title: 'High-Level Advocacy',
    text: 'A time-bound High-Level Panel and a political panel of Heads of State developing concrete proposals to reform global health governance and, progressively, development finance architecture.',
  },
  {
    title: 'Anchor Partnerships',
    text: 'Strategy labs, pilots, and scale-up vehicles including SUSTAIN, the 4D platforms, and other initiatives demonstrating what country-led, sovereignty-respecting development looks like in practice.',
  },
  {
    title: 'Direct Secretariat Action',
    text: 'Coordinating OCTagon, the Digital Skills Passport, the Virtual Dealroom, and adjacent workstreams under the guidance of the Presidential Council and the Global College.',
  },
]

const journeyHero: HeroContent = {
  eyebrow: 'Convening Record',
  title: 'A Movement Built in Public, Accountable at Every Stage',
  subtitle:
    'The journey from Accra to Davos to Addis Ababa is not a sequence of separate events. It is a single argument, accumulating force through documented convenings and recorded commitments.',
  image: '/Addis_images/11.png',
}

const journeyTimeline: JourneyNode[] = [
  {
    date: 'August 2025',
    location: 'Accra, Ghana',
    title: 'Africa Health Sovereignty Summit',
    summary:
      'President Mahama convened global health and development leaders around a specific diagnosis: Africa’s health sovereignty crisis was a symptom of structural dependency, not a funding shortfall.',
    significance:
      'The Summit established the conceptual architecture of the Accra Reset before the initiative had a formal name. It was the proof of concept.',
    documents: ['Accra Reset One-Pager', 'Essay / Manifesto'],
    image: '/Addis_images/1.png',
  },
  {
    date: 'September 2025',
    location: 'New York, USA',
    title: '80th United Nations General Assembly',
    summary:
      'On the sidelines of UNGA 80, world leaders unveiled the Presidential Council and the High-Level Panel, formally chartering the Club of Accra.',
    significance:
      'The initiative crossed the threshold from movement to institution, with named principals, published governance documents, and a clear programme of work.',
    documents: ['UNGA Concept Note', 'UNGA Programme', 'UNGA Briefing Note'],
    image: '/Addis_images/2.png',
  },
  {
    date: 'November 2025',
    location: 'Johannesburg, South Africa',
    title: 'G20 Sidelines Meeting',
    summary:
      'The Guardians’ Circle joined with the G20 South Africa Presidency leadership to issue a joint statement of shared intent directed at the multilateral development finance community.',
    documents: ['G20 Guardians Joint Statement', 'G20 Sidelines Meeting Report'],
    image: '/Addis_images/3.png',
  },
  {
    date: 'January 2026',
    location: 'Davos, Switzerland',
    title: 'World Economic Forum Annual Meeting',
    summary:
      'The Club of Accra hosted its most high-profile convening to date. Outputs included the soft launch of OCTagon-Health, the formal GHAG convening, and the recruitment of pathfinder private sector partners.',
    documents: ['Davos Concept Note', 'Davos Programme'],
    image: '/Addis_images/4.png',
  },
  {
    date: 'February 2026',
    location: 'Addis Ababa, Ethiopia',
    title: 'Addis Reckoning',
    summary:
      'The most institutionally dense convening in the Accra Reset’s first year, held with the AU Commission, AUDA-NEPAD, and the Alliance of African Multilateral Financial Institutions.',
    participants:
      'Participants included President Mahama, Vice President Kashim Shettima, Baroness Jennifer Chapman, Professor Jeffrey Sachs, Dr. Jean Kaseya, Professor Mohamed Janabi, Dr. Sidi Ould Tah, Dr. Mark Dybul, and Ellen Johnson-Sirleaf.',
    documents: ['Addis Reckoning Concept Note', 'Full Programme', 'Run of Show', 'Video Script', 'Moderator Brief'],
    image: '/Addis_images/5.png',
  },
]

const upcomingMilestones = [
  {
    title: 'North-South Dialogues',
    timing: '2026',
    summary:
      'A focused plurilateral process between Global South and Global North partners across critical minerals, industrial AI, skills mobility, and health systems.',
  },
  {
    title: 'World Health Assembly, Geneva',
    timing: 'May 2026',
    summary:
      'Synthesis of early OCTagon-Health deliverables and deal-quality lessons, including compact quality and PHC protection frameworks.',
  },
  {
    title: 'Prosperity Sphere Deep-Dive Convenings',
    timing: 'H1 2026',
    summary:
      'Country-level technical convenings in the Great Lakes and Nile Basin Spheres focused on pipeline development, governance model design, and pilot commitments.',
  },
]

const governanceHero: HeroContent = {
  eyebrow: 'The Club of Accra',
  title: 'The Institutional Architecture of the Accra Reset',
  subtitle:
    'Political authority, moral stewardship, technical intelligence, and professional execution are separated into distinct but interdependent bodies, each with a defined mandate and accountability.',
  image: '/new-ui-images/governance-and-partners/hero.jpg',
}

const presidents: PersonCard[] = [
  {
    name: 'H.E. John Dramani Mahama',
    role: 'President, Republic of Ghana',
    image: '/new-ui-images/governance-and-partners/president-mahama.png',
  },
  {
    name: 'H.E. William Ruto',
    role: 'President, Republic of Kenya',
    image: '/new-ui-images/governance-and-partners/president-ruto.png',
  },
  {
    name: 'H.E. Luiz Inacio Lula da Silva',
    role: 'President, Federative Republic of Brazil',
    image: '/new-ui-images/governance-and-partners/president-lula.png',
  },
  {
    name: 'H.E. Mia Amor Mottley',
    role: 'Prime Minister, Barbados',
    image: '/new-ui-images/governance-and-partners/president-mottley.png',
  },
  {
    name: 'H.E. Abdel Fattah El-Sisi',
    role: 'President, Arab Republic of Egypt',
    image: '/new-ui-images/governance-and-partners/president-el-sisi.png',
  },
  {
    name: 'H.E. Felix Tshisekedi',
    role: 'President, Democratic Republic of Congo',
    image: '/new-ui-images/governance-and-partners/president-tshisekedi.png',
  },
]

const partnerNames = [
  'AfroChampions',
  'Rockefeller Foundation',
  'Bill & Melinda Gates Foundation',
  'Georgetown University',
  'Confederation of Indian Industry',
  'African Council on Global Affairs',
  'AfCFTA Hub Network',
  'Konfidants',
]

const footerDocuments: FooterDocumentLink[] = [
  { label: 'The Accra Reset Charter' },
  { label: 'Davos Concept Note', to: '/DAVOS/2026' },
  { label: 'Addis Reckoning Concept Note', to: '/Addis/2026' },
  { label: 'UNGA Briefing Note' },
]

export const useAccraContent = () => ({
  navigation,
  homepageHero,
  diagnosisItems,
  welcomeQuote,
  resetAgenda,
  guardians,
  homepageJourney,
  accraResetHero,
  accraOrigins,
  tripleDependencyExtended,
  differentiators,
  benchmarkCards,
  theoryOfChange,
  whyNowHero,
  whyNowSections,
  whatWeAreBuildingHero,
  prosperitySpheres,
  enablers,
  howItWorksHero,
  sovereigntyLogicDimensions,
  programmaticBuckets,
  journeyHero,
  journeyTimeline,
  upcomingMilestones,
  governanceHero,
  presidents,
  partnerNames,
  footerDocuments,
})
