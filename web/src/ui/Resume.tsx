import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'

// 履历数据（双语）：五条内容顺序与 glb 中的五个 focus 节点一一对应。
interface ResumeGroup {
  heading: string
  items: string[]
}

interface ResumeEntry {
  period: string
  place?: string
  role?: string
  points?: string[]
  keywords?: string[]
  groups?: ResumeGroup[]
  tools?: string[]
  kind?: 'project' | 'capabilities' | 'education'
}

const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2025.11—2026.06',
        place: 'Sichuan Yiruan Information Technology Co., Ltd.',
        role: 'Solution Engineer',
        keywords: ['Requirements', 'Delivery', 'SOP'],
        points: [
          'Translate client needs into executable technical plans, defining priorities, boundaries, and acceptance standards.',
          'Coordinate across departments, track projects, and lead reviews while building SOP and solution templates.',
          'Connecting client needs with technical execution to give complex projects a clear path to delivery.',
        ],
      },
      {
        period: '2026.03—2026.06',
        place: 'Guilin Property Company Delivery Project',
        role: 'Project Lead',
        kind: 'project',
        groups: [
          { heading: '01 / TRANSLATE', items: ['Clarify on-site needs and delivery language.'] },
          { heading: '02 / COORDINATE', items: ['Align roles, information, and working cadence.'] },
          { heading: '03 / SYSTEMIZE', items: ['Document the delivery flow and handoff records.'] },
        ],
        points: ['Reduce information loss and improve collaboration and delivery.'],
      },
      {
        period: '2024.12—2025.11',
        place: 'Guangzhou Pinwo E-commerce Co., Ltd.',
        role: 'Independent Site Operations / FB Ads',
        keywords: ['Storefront', 'Meta Ads', 'Automation'],
        points: [
          'Managed independent-site operations, Facebook advertising, and data reviews.',
          'Coordinated the team and built Excel automations and templates, reducing repeat manual-operation time by about 40%.',
          'Using data, process, and tools to move growth work from repeated execution to continuous optimization.',
        ],
      },
      {
        period: 'CAPABILITIES',
        kind: 'capabilities',
        groups: [
          { heading: 'Requirement Analysis', items: ['Turn ambiguous needs into clear priorities, boundaries, and acceptance criteria.'] },
          { heading: 'Solution Design', items: ['Shape practical workflows and solution structures around the delivery context.'] },
          { heading: 'Project Delivery', items: ['Coordinate work, track progress, and improve handoffs through review and SOPs.'] },
          { heading: 'AI × Efficiency', items: ['Use AI and automation tools to reduce repetitive operational work.'] },
        ],
        tools: ['ChatGPT', 'Claude', 'Codex', 'Excel', 'Shopify', 'Meta Ads'],
      },
      {
        period: '2020.09—2024.06',
        place: 'Central South University of Forestry and Technology',
        role: 'B.A. in Agricultural and Forestry Economics',
        kind: 'education',
      },
    ],
  },
  zh: {
    title: '履历',
    entries: [
      {
        period: '2025.11—2026.06',
        place: '四川易软信息技术有限公司',
        role: '解决方案工程师',
        keywords: ['需求', '交付', 'SOP'],
        points: [
          '将客户需求翻译为可执行的技术方案，明确优先级、边界与验收标准。',
          '推进跨部门协同、项目跟踪与阶段复盘，沉淀 SOP 与解决方案模板。',
          '连接客户需求与技术执行，让复杂项目拥有清晰的落地路径。',
        ],
      },
      {
        period: '2026.03—2026.06',
        place: '桂林某物业公司交付项目',
        role: '项目负责人',
        kind: 'project',
        groups: [
          { heading: '01 / TRANSLATE', items: ['梳理现场需求与交付口径。'] },
          { heading: '02 / COORDINATE', items: ['协调相关角色、信息与工作节奏。'] },
          { heading: '03 / SYSTEMIZE', items: ['沉淀交付流程与交接文档。'] },
        ],
        points: ['降低信息流转损耗，提升协作与交付。'],
      },
      {
        period: '2024.12—2025.11',
        place: '广州品沃电子商务有限公司',
        role: '独立站运营 / Facebook 广告',
        keywords: ['独立站', 'Facebook Ads', '自动化'],
        points: [
          '负责独立站运营、Facebook 广告投放与数据复盘。',
          '协调团队协作，搭建 Excel 自动化与模板，重复性手动操作时间约减少 40%。',
          '用数据、流程和工具，让增长工作从重复执行走向持续优化。',
        ],
      },
      {
        period: '能力',
        kind: 'capabilities',
        groups: [
          { heading: 'Requirement Analysis', items: ['拆解模糊需求，明确优先级、边界与验收标准。'] },
          { heading: 'Solution Design', items: ['围绕交付场景设计可执行的流程与方案结构。'] },
          { heading: 'Project Delivery', items: ['通过协同、跟踪、复盘与 SOP 改善交付衔接。'] },
          { heading: 'AI × Efficiency', items: ['利用 AI 与自动化工具减少重复性运营工作。'] },
        ],
        tools: ['ChatGPT', 'Claude', 'Codex', 'Excel', 'Shopify', 'Meta Ads'],
      },
      {
        period: '2020.09—2024.06',
        place: '中南林业科技大学',
        role: '农林经济管理本科',
        kind: 'education',
      },
    ],
  },
}

// 五条履历依次对应 glb 的 focus-1…focus-5：易软、物业交付、品沃、能力、教育。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group, kind }: { group: ResumeGroup; kind?: ResumeEntry['kind'] }) {
  const className = kind === 'project' ? 'tl-group tl-method-block' : kind === 'capabilities' ? 'tl-group tl-capability' : 'tl-group'

  return (
    <motion.div className={className} variants={itemV}>
      <div className="tl-group-head">{group.heading}</div>
      <ul className="tl-points">
        {group.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className={`tl-entry${entry.kind === 'education' ? ' tl-entry-education' : ''}`}
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        {entry.place && (
          <motion.div className="tl-head" variants={itemV}>
            <h3 className="tl-place">{entry.place}</h3>
          </motion.div>
        )}
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.keywords && (
          <motion.div className="tl-keywords" variants={itemV}>
            {entry.keywords.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </motion.div>
        )}
        {entry.groups?.map((group, groupIndex) => <Group key={groupIndex} group={group} kind={entry.kind} />)}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((point, pointIndex) => (
              <li key={pointIndex}>{point}</li>
            ))}
          </motion.ul>
        )}
        {entry.tools && (
          <motion.p className="tl-tools" variants={itemV}>
            <span>Tools</span>
            {entry.tools.join(' · ')}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]

  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((entry, index) => (
          <Entry key={index} entry={entry} index={index} />
        ))}
      </div>
    </section>
  )
}
