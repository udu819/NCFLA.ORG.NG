import type { GeopoliticalZone } from '../types/ncfla';

export const ASSETS = {
  logo: '/assets/aistudio/NCFLA_Logo_9d0dad95.png',
  manifestoPdf: '/assets/aistudio/NCFLA_Founding_Manifesto_V1_0ac45a3f.pdf',
  chairmanFormal: '/assets/aistudio/Umar_Shuaibu_Gwarzo_3_28f037e8.png',
  chairmanWave: '/assets/aistudio/Umar_Shuaibu_Gwarzo_2_5bb6f37a.png',
  tinubuPortrait: '/assets/aistudio/President-Bola-Tinubu-Picture-_bea4bb22.jpg',
  tinubuCouncil: '/assets/aistudio/President-Tinubu_68a3cefb.webp',
  tinubuSeal: '/assets/aistudio/images_b4e7296a.jfif',
  tinubuAddress: '/assets/aistudio/Tinubu-address-nation_d971b8f7.jpg',
  stakeholders: [
    {
      src: '/assets/aistudio/FB_IMG_1784976592658_f6075433.jpg',
      title: 'Hon. Joseph Adeboye',
      caption: 'Chairman, Southern Region',
    },
    {
      src: '/assets/aistudio/image_164b0fb6_4f8d6f87.jpg',
      title: 'Hon. (Alhaji) Musa Zubairu',
      caption: 'Chairman, Northern Region',
    },
    {
      src: '/assets/aistudio/FB_IMG_1784977004488_d8a02a77.jpg',
      title: 'Hon. Nkasiobi Madumere',
      caption: 'Secretary General',
    },
    {
      src: '/assets/aistudio/IMG-20251117-WA1046_b7aff3df.jpg',
      title: 'Hon. Saadu Usman',
      caption: 'Director of Communication',
    },
  ],
} as const;

export const COALITION_INFO = {
  name: 'National Coalition of Former Legislative Aspirants',
  acronym: 'NCFLA',
  motto: 'Experience · Unity · Service · Democratic Progress',
  documentDate: 'December 2026',
  phone: '+234 (0) 707 723 8573',
  phoneHref: 'tel:+2347077238573',
  email: 'contact@ncfla.org.ng',
  emailHref: 'mailto:contact@ncfla.org.ng',
  chairman: {
    name: 'Hon. (Amb) Dr. Umar Shuaibu Gwarzo',
    honors: 'DFCISM, FIAP, CIISM',
    title: 'Chairman, Founder & National Convener',
    background: 'Former House of Representatives Aspirant, Kabo/Gwarzo Federal Constituency (NDC)',
    summary:
      'Hon. (Amb) Dr. Umar Shuaibu Gwarzo initiated the National Coalition of Former Legislative Aspirants (NCFLA) following his House of Representatives aspiration for Kabo/Gwarzo Federal Constituency under the National Democratic Congress (NDC), declaring readiness to collaborate with the All Progressives Congress (APC) and willing democratic stakeholders in lawful support of President Bola Ahmed Tinubu’s 2027 re-election.',
  },
  president: {
    name: 'President Bola Ahmed Tinubu, GCFR',
    mandate: '2027 Presidential Re-Election Support Platform',
    declaration:
      'The Coalition declares its intention to support President Bola Ahmed Tinubu’s re-election bid in the 2027 presidential election through peaceful, lawful and democratic engagement—recognizing that every Nigerian voter is entitled to an independent choice earned through credible information, open dialogue, and respect for the ballot.',
  },
} as const;

export const NIGERIA_STATES_BY_ZONE: Record<GeopoliticalZone, string[]> = {
  'North-Central': ['Benue', 'FCT Abuja', 'Kogi', 'Kwara', 'Nasarawa', 'Niger', 'Plateau'],
  'North-East': ['Adamawa', 'Bauchi', 'Borno', 'Gombe', 'Taraba', 'Yobe'],
  'North-West': ['Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Sokoto', 'Zamfara'],
  'South-East': ['Abia', 'Anambra', 'Ebonyi', 'Enugu', 'Imo'],
  'South-South': ['Akwa Ibom', 'Bayelsa', 'Cross River', 'Delta', 'Edo', 'Rivers'],
  'South-West': ['Ekiti', 'Lagos', 'Ogun', 'Ondo', 'Osun', 'Oyo'],
};

export const ALL_STATES: string[] = Object.values(NIGERIA_STATES_BY_ZONE).flat().sort();

export function getZoneForState(state: string): GeopoliticalZone {
  for (const [zone, states] of Object.entries(NIGERIA_STATES_BY_ZONE)) {
    if (states.includes(state)) return zone as GeopoliticalZone;
  }
  return 'North-West';
}

export const GUIDING_PRINCIPLES = [
  'Constitutionalism & Rule of Law',
  'Democratic Pluralism',
  'National Unity & Inclusion',
  'Peaceful Political Competition',
  'Integrity & Transparency',
  'Accountability & Non-Violence',
  'Equal Dignity of Members',
  'Respect for Party & INEC Independence',
];

export const SPECIFIC_OBJECTIVES = [
  'Bring together eligible former House of Representatives and State Assembly aspirants from different political parties, subject to free consent and membership criteria.',
  'Establish a functional national, zonal, state, local government, and ward-level network across all 36 states and the FCT.',
  'Encourage members to deploy their political experience, community relationships, and civic networks for peaceful voter education and lawful public engagement.',
  'Facilitate dialogue between members, APC structures, and other authorized campaign stakeholders without claiming authority to bind or represent those bodies.',
  'Provide a platform for policy discussion, public feedback, and constructive communication about national development priorities.',
  'Promote unity and reconciliation among aspirants and supporters who experienced disappointment or disagreement during party primaries.',
  'Encourage women, young people, persons with disabilities, and under-represented communities to participate meaningfully in lawful Coalition activities.',
  'Train members in responsible political communication, election law, conflict prevention, volunteer coordination, and public accountability.',
  'Maintain accurate, consent-based membership records and protect sensitive personal information.',
  'Mobilize transparent voluntary contributions and in-kind support strictly in accordance with applicable law.',
  'Monitor and evaluate Coalition activities through measurable indicators and periodic public reports.',
  'Encourage peaceful acceptance of lawful electoral outcomes and reliance on legal channels for resolving disputes.',
];

export const ORGANIZATIONAL_TIERS = [
  {
    code: 'Tier A',
    title: 'National Convention',
    scope: 'Highest Policy-Making Forum',
    description:
      'Comprises accredited delegates from Nigeria’s six geopolitical zones and states. Adopts the constitution, elects or confirms national officers, receives annual reports, approves strategic priorities, and considers constitutional amendments.',
  },
  {
    code: 'Tier B',
    title: 'National Executive Council (NEC)',
    scope: 'National Policy Implementation & Oversight',
    description:
      'Responsible for national administration, policy implementation, coordination, and institutional oversight across sixteen defined executive and directorate offices.',
  },
  {
    code: 'Tier C',
    title: 'Zonal Coordinating Committees',
    scope: '6 Geopolitical Zones',
    description:
      'Six committees corresponding to Nigeria’s geopolitical zones. Each coordinates state chapters, prepares zonal work plans, resolves operational issues, and submits quarterly reports to the National Secretariat.',
  },
  {
    code: 'Tier D',
    title: 'State Executive Committees',
    scope: '36 States & FCT Abuja',
    description:
      'Maintains verified state membership registers, coordinates engagement with relevant stakeholders, supervises constituency chapters, and reports activities to the Zonal Coordinating Committee.',
  },
  {
    code: 'Tier E',
    title: 'Federal & State Constituency Chapters',
    scope: 'Legislative Constituency Level',
    description:
      'Connects former House of Representatives and State Assembly aspirants and their civic networks across local government areas, coordinating community engagement and local issue feedback.',
  },
  {
    code: 'Tier F',
    title: 'Local Government & Area Council Committees',
    scope: '774 LGAs & Area Councils',
    description:
      'Coordinates local meetings, volunteer development, civic information activities, and ward-level support networks.',
  },
  {
    code: 'Tier G',
    title: 'Ward & Community Units',
    scope: 'Grassroots Foundation',
    description:
      'Maintains direct contact with members, identifies community concerns, organizes lawful local meetings, and escalates civic feedback to the appropriate chapter.',
  },
];

export const NEC_OFFICES = [
  { office: 'National Chairman (The President)', mandate: 'Political and institutional leadership; presides over national meetings and represents the Coalition.' },
  { office: 'Deputy National Chairmen (North & South)', mandate: 'Regional leadership balance and deputy executive coordination across Northern and Southern zones.' },
  { office: 'Secretary-General & Deputy Secretary', mandate: 'Maintains minutes, official correspondence, consent-based membership records, and institutional archives.' },
  { office: 'Treasurer & Financial Secretary', mandate: 'Dual-authorization financial controls, budgets, receipts, and quarterly NEC financial statements.' },
  { office: 'Director of Organization', mandate: 'Supports chapter formation, structure mapping, and operational performance across states and LGAs.' },
  { office: 'Director of Strategy and Research', mandate: 'Coordinates evidence-based policy briefs and governance research teams.' },
  { office: 'Director of Communications', mandate: 'Central communications desk, factual press engagement, and rapid misinformation correction.' },
  { office: 'Director of Legal and Compliance', mandate: 'Maintains the Electoral Act, INEC, tax, association, and data-protection compliance register.' },
  { office: 'Director of Mobilization', mandate: 'Coordinates grassroots outreach, listening sessions, and volunteer mobilization calendars.' },
  { office: 'Director of Women Affairs', mandate: 'Advances meaningful inclusion and leadership of women aspirants and community organizers.' },
  { office: 'Director of Youth Affairs', mandate: 'Engages young leaders, first-time voters, and youth civic networks in peaceful participation.' },
  { office: 'Director of Inter-Party & Stakeholder Relations', mandate: 'Maintains respectful liaison with APC officials, traditional rulers, professional bodies, and civil society.' },
  { office: 'Director of Monitoring and Evaluation', mandate: 'Tracks chapter quarterly reports, verified membership growth, and measurable performance indicators.' },
];

export const STRATEGIC_PROGRAMMES = [
  {
    index: '01',
    title: 'Aspirants’ Network and Reconciliation Programme',
    summary:
      'Establish a verified, consent-based directory of willing former aspirants, provide a dignified forum for dialogue, identify areas of shared interest, and turn post-primary political experience into constructive civic participation rather than disengagement.',
  },
  {
    index: '02',
    title: 'Grassroots Civic Engagement Programme',
    summary:
      'Support lawful community meetings, listening sessions, and public forums where residents discuss development priorities and receive accurate information about public policy and the electoral process in an atmosphere respectful of opposing views.',
  },
  {
    index: '03',
    title: 'Policy and Public Accountability Programme',
    summary:
      'Convene research and policy teams to review publicly available data on national development, infrastructure, economic opportunity, education, health, security, and social protection—publishing balanced briefs that clearly separate verified facts, opinion, and proposals.',
  },
  {
    index: '04',
    title: 'Stakeholder Relations Programme',
    summary:
      'Maintain respectful engagement with APC officials, authorized campaign structures, traditional and community leaders, professional associations, and civil society groups—ensuring formal partnerships or branding always carry written permission.',
  },
  {
    index: '05',
    title: 'Leadership and Volunteer Development Programme',
    summary:
      'Deliver structured training on public speaking, ethical communication, meeting management, conflict sensitivity, volunteer safeguarding, election observation awareness, and compliance—strictly prohibiting inducements or coercion.',
  },
  {
    index: '06',
    title: 'Communications and Information Integrity Programme',
    summary:
      'Operate a central communications desk, state spokespersons, and a rapid correction protocol—banning fabricated endorsements, manipulated media, impersonation, defamatory content, and unverified allegations.',
  },
];

export const ACTION_PLAN_PHASES = [
  {
    phase: 'Phase One',
    title: 'Founding and Consultation',
    activities:
      'Issue the founding declaration; appoint an interim steering committee; prepare draft constitution and code of conduct; consult willing former aspirants; identify statutory compliance obligations; establish a temporary secretariat.',
    deliverables: ['Founding minutes', 'Draft constitution', 'Interim leadership list', 'Compliance checklist', 'Consultation report'],
  },
  {
    phase: 'Phase Two',
    title: 'Membership Verification and Structure Formation',
    activities:
      'Open voluntary membership registration; verify aspirant status proportionately; appoint zonal focal persons; begin zonal, state, and local chapter formation; establish data-protection procedures; map baseline structure.',
    deliverables: ['Verified membership register', 'Zonal & state contact directory', 'Chapter formation report', 'Secure recordkeeping protocol'],
  },
  {
    phase: 'Phase Three',
    title: 'Capacity Building and Stakeholder Engagement',
    activities:
      'Conduct leadership and volunteer orientation; hold stakeholder consultations; establish policy and communications teams; prepare a national engagement calendar; institute a transparent funding framework.',
    deliverables: ['Training materials', 'Stakeholder engagement plan', 'Policy work programme', 'Communications protocol', 'Approved budget'],
  },
  {
    phase: 'Phase Four',
    title: 'Coordinated Public Engagement',
    activities:
      'Conduct lawful public forums, listening sessions, and policy discussions subject to applicable permits; coordinate with authorized party and campaign structures; publish periodic activity summaries.',
    deliverables: ['Activity reports', 'Public policy notes', 'Financial summaries', 'Chapter performance reviews'],
  },
  {
    phase: 'Phase Five',
    title: 'Election-Period Coordination',
    activities:
      'Align all campaign-related activities strictly with the published INEC timetable, Electoral Act, and authorized campaign instructions—supporting peaceful participation and accurate voter education without claiming party or EMB powers.',
    deliverables: ['Compliance-cleared activity calendar', 'Volunteer code', 'Incident-reporting channel', 'Post-activity reports'],
  },
  {
    phase: 'Phase Six',
    title: 'Review and Institutional Continuity',
    activities:
      'Within 90 days after the 2027 presidential election, conduct an independent internal review of governance, finances, membership, and outcomes; document lessons learned; decide on continuity under a fresh convention mandate.',
    deliverables: ['Final evaluation report', 'Audited financial statement', 'Lessons-learned document', 'Convention resolutions'],
  },
];

export const ME_INDICATORS = [
  'Number of verified and consenting members across Primary and Supporting categories',
  'Number of functioning state, constituency, LGA, and ward chapters',
  'Geographical coverage across Nigeria’s 6 geopolitical zones and 36 states + FCT',
  'Attendance and participation levels at lawful community listening sessions',
  'Number of volunteers trained in ethical communication and election law',
  'Timeliness of quarterly NEC financial reports and independent annual audits',
  'Number of evidence-based policy briefs and voter education products published',
  'Number of documented stakeholder consultations conducted',
  'Response time for correcting misinformation through the Communications Desk',
  'Complaints resolved fairly and compliance incidents addressed under due process',
];

export const MANIFESTO_CHAPTERS = [
  {
    id: 'preamble',
    number: '00',
    title: 'Preamble & Declaration of Establishment',
    paragraphs: [
      'We, former and current political aspirants who contested or sought the nominations of political parties for election to the Federal House of Representatives and State House of Assembly, and who remain committed to democratic participation, national development and peaceful political engagement, hereby propose the establishment of the National Coalition of Former Legislative Aspirants (NCFLA). The Coalition is conceived as a voluntary, nationwide and non-party support platform through which eligible aspirants, their political associates and civic networks may organize lawful engagement in support of the re-election of President Bola Ahmed Tinubu in the 2027 presidential election.',
      'The Coalition is initiated under the leadership of Hon. (Amb) Dr. Umar Shuaibu Gwarzo, who sought the House of Representatives nomination for Kabo/Gwarzo Federal Constituency under the National Democratic Congress (NDC) and has declared his readiness to work with the All Progressives Congress (APC) and other willing democratic stakeholders in support of President Tinubu’s re-election. His transition from seeking a legislative ticket to supporting a national presidential campaign is presented as a voluntary political decision and an invitation to others who wish to contribute their experience, networks and organizational capacity to a common national undertaking.',
      'The Coalition recognizes that losing a party primary does not erase a person’s political experience, public service commitment, relationships with constituents or ability to contribute constructively to national affairs. It seeks to provide a peaceful and dignified platform for aspirants who choose to redirect their political energy toward a shared national objective, while respecting each person’s constitutional rights, party membership, political independence and freedom of association.',
      'This manifesto is a founding policy and organizational document. The proposed name, acronym, logo, membership rules and governance arrangements shall be subject to consultation, legal review and adoption at the inaugural national convention. The Coalition shall not present itself as an official organ of the APC, INEC or the Federal Government unless duly authorized in writing by the relevant institution. It shall not claim to speak for any political party without express authority.',
    ],
  },
  {
    id: 'vision-mission',
    number: '01—02',
    title: 'Vision & Mission',
    paragraphs: [
      'VISION: To build a credible, disciplined, inclusive and nationwide coalition of former legislative aspirants and their support networks that contributes peacefully and lawfully to President Bola Ahmed Tinubu’s 2027 re-election effort, while strengthening democratic participation, political cooperation and constructive citizen engagement across Nigeria.',
      'MISSION: To unite willing former Federal House of Representatives and State Assembly aspirants from political parties across the country; convert their political experience and grassroots relationships into organized civic and political engagement; promote informed discussion of national policy and governance; and coordinate transparent, lawful and peaceful support for the presidential candidate and party platform they have chosen to support in 2027.',
    ],
  },
  {
    id: 'principles',
    number: '03',
    title: 'Guiding Principles and Values',
    paragraphs: [
      'The Coalition shall be guided by constitutionalism, democracy, national unity, respect for pluralism, peaceful political competition, inclusion, integrity, transparency, accountability, non-violence, equal dignity of members, and respect for the lawful authority of political parties and electoral institutions. Membership shall not require anyone to renounce a lawful identity or affiliation except where a specific office or activity creates a genuine conflict that must be resolved under the Coalition’s rules.',
      'The Coalition rejects intimidation, hate speech, ethnic or religious discrimination, coercion, misinformation, the misuse of public resources and any attempt to obstruct another person’s lawful political participation. It shall promote issue-based engagement and ensure that its activities do not undermine the independence of INEC or the rights of voters.',
    ],
  },
  {
    id: 'membership',
    number: '05',
    title: 'Membership and Eligibility',
    paragraphs: [
      'Membership shall be open ONLY to aspirants that contested primary elections for the Federal House of Representatives and States Assembly under different political parties and above who accept this manifesto and voluntarily subscribe to the Coalition’s objectives. The primary membership category shall comprise persons who contested, sought or were duly cleared to pursue nomination for Federal House of Representatives and State Assembly in a political party’s primary process, but did not emerge as the party’s candidate. Supporting membership may be offered to former aspirants’ campaign coordinators, political associates, community organizers, professionals, youth and women leaders, and other citizens who support the Coalition’s lawful objectives.',
      'A person shall not be enrolled without informed consent. Membership shall not be based on ethnicity, religion, gender, disability, region or economic status. The Coalition may request reasonable evidence of a person’s aspirant status for verification, but shall collect only information necessary for that purpose. Sensitive personal information, identity documents and contact lists shall be securely handled, access-limited and retained only as long as reasonably necessary.',
      'Members shall be free to maintain their existing party membership, subject to the constitution and rules of their political party. Any decision to join, leave or change a political party remains an individual decision and shall not be compelled by the Coalition. Members shall not use the Coalition’s name to imply endorsement of a party office, candidate or transaction without written authorization.',
    ],
  },
  {
    id: 'communications',
    number: '10',
    title: 'Communications, Publicity and Media Policy',
    paragraphs: [
      'All public statements shall be issued by authorized spokespersons or approved chapter representatives. Communications shall be factual, respectful and consistent with the Coalition’s adopted positions. Members shall not publish confidential records, private contact details or unverified allegations. The Coalition may use press briefings, interviews, public statements, community meetings, printed materials and digital platforms, subject to applicable law and platform rules.',
      'The Coalition shall distinguish its own statements from official statements of the APC, the Presidency, government agencies and authorized campaign organizations. It shall not use official logos, insignia, photographs or branding in a manner that falsely implies institutional authorization. Corrections shall be issued promptly where material errors are identified.',
    ],
  },
  {
    id: 'finance',
    number: '11',
    title: 'Finance, Resource Mobilization and Accountability',
    paragraphs: [
      'The Coalition shall operate a transparent and documented financial system. Funding may consist of voluntary membership dues, lawful donations, approved fundraising activities and permitted in-kind contributions. No contribution shall be accepted where its source is unlawful, prohibited, concealed or inconsistent with applicable requirements. The Coalition shall not promise contracts, appointments, government benefits or political favours in exchange for contributions or membership.',
      'All funds shall be received into an account approved by the governing body and operated under dual authorization. Expenditure shall require an approved budget, supporting documentation and proper authorization. Cash transactions shall be minimized and recorded. Quarterly financial reports shall be presented to the National Executive Council, while annual accounts shall be independently reviewed or audited as required by law and the Coalition’s constitution. Donor records shall be maintained securely and disclosed where legally required.',
    ],
  },
  {
    id: 'governance',
    number: '12',
    title: 'Governance, Discipline and Dispute Resolution',
    paragraphs: [
      'The Coalition shall adopt a written constitution, membership register, code of conduct, financial policy, conflict-of-interest policy and disciplinary procedure. Officers shall disclose actual or potential conflicts and shall not participate in decisions where their personal interests could improperly influence the outcome. Leadership selection shall be conducted through transparent procedures approved by the National Convention.',
      'Complaints shall first be addressed through chapter-level mediation where appropriate. Unresolved matters may be referred to a national ethics and dispute-resolution committee, with an appeal to the National Executive Council or Convention as defined in the constitution. Every person facing disciplinary action shall receive notice of the allegation and a fair opportunity to respond. Sanctions may include advice, warning, suspension or termination of membership, subject to due process. Violence, threats, harassment, fraud, misuse of funds and deliberate misrepresentation of the Coalition may constitute serious misconduct.',
    ],
  },
  {
    id: 'compliance',
    number: '13',
    title: 'Legal and Electoral Compliance',
    paragraphs: [
      'The Coalition shall obtain competent Nigerian legal advice before commencing activities that may trigger registration, reporting, campaign, fundraising, tax, data-protection or other statutory obligations. It shall remain an independent voluntary association unless and until its members lawfully decide otherwise. It shall not hold itself out as a registered political party, a campaign committee formally appointed by a candidate, or an official APC structure without the relevant legal status or written authorization.',
      'The Coalition shall comply with the Constitution of the Federal Republic of Nigeria, the applicable Electoral Act in force, current INEC regulations and guidelines, relevant court orders, data-protection requirements, public-order rules and all other applicable laws. Since electoral laws and INEC timetables may be amended, the Legal and Compliance Directorate shall maintain a current compliance register and obtain updated advice before major public activities. The Coalition shall not engage in vote buying, inducement, intimidation, hate speech, unlawful use of public resources or activities intended to interfere with voting or result collation.',
    ],
  },
  {
    id: 'declaration',
    number: '15—16',
    title: 'Declaration of Support & Founding Resolution',
    paragraphs: [
      'The Coalition declares its intention to support President Bola Ahmed Tinubu’s re-election bid in the 2027 presidential election through peaceful, lawful and democratic engagement. It recognizes that every Nigerian voter is entitled to make an independent choice and that political support must be earned through public argument, credible information, respectful engagement and respect for the ballot.',
      'The Coalition’s founding leadership under Hon. (Amb) Dr. Umar Shuaibu Gwarzo calls on members to place national peace, democratic stability and responsible citizenship above personal grievances arising from primary elections. The loss of a nomination contest should not be a reason for political withdrawal or hostility. It can instead become an opportunity for cooperation, policy engagement and continued service.',
      'This manifesto shall serve as the proposed founding framework of the National Coalition of Former Legislative Aspirants (NCFLA) until adopted, amended or replaced by the inaugural National Convention. Proposed founding office: Founding National Convener — Hon. (Amb) Dr. Umar Shuaibu Gwarzo. Proposed motto: Experience, Unity, Service and Democratic Progress.',
    ],
  },
  {
    id: 'drafting-note',
    number: 'Note',
    title: 'Important Drafting Note',
    paragraphs: [
      'This is a proposed founding manifesto, not evidence of legal registration, official APC endorsement or appointment by President Bola Ahmed Tinubu or any authorized campaign body. Before public launch, the founders should confirm the organization’s name and acronym are available, obtain Nigerian legal advice on the appropriate form of association and applicable electoral rules, approve a constitution and code of conduct, and secure written permission before using any party or campaign branding. INEC’s published timetable and 2026 regulations should be checked for the latest applicable dates and requirements before scheduling campaign-related activities.',
    ],
  },
];
