export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'SELECTED WORK',
    closeLabel: '返回',
    openLabel: '查看方向',
    hint: '继续下滑',
    awardsLabel: '标签',
    visitLabel: '查看详情',
    detailPlaceholder: '案例内容整理中',
    phImageLabel: '内容占位',
    phButtonLabel: '链接待补充',
    countLabel: (n) => `${n} 个方向`,
    sections: [
      { id: 'b2b-delivery', no: '01', title: 'B端解决方案与项目交付', tagline: "Problems I've worked on.", items: [{ name: '需求拆解、方案设计与项目交付', slug: 'b2b-delivery' }] },
      { id: 'growth-operations', no: '02', title: '独立站与增长运营', tagline: "Problems I've worked on.", items: [{ name: '广告、数据、转化流程与协同', slug: 'growth-operations' }] },
      { id: 'ai-workflow', no: '03', title: 'AI × Workflow', tagline: "Problems I've worked on.", items: [{ name: 'AI 工具在真实工作流程中的效率探索', slug: 'ai-workflow' }] },
      { id: 'data-automation', no: '04', title: 'Data × Automation', tagline: "Problems I've worked on.", items: [{ name: 'Excel 模板、标准化流程与效率优化', slug: 'data-automation' }] },
    ],
  },
  en: {
    title: 'SELECTED WORK',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Tags',
    visitLabel: 'View details',
    detailPlaceholder: 'Case details are being prepared.',
    phImageLabel: 'Content placeholder',
    phButtonLabel: 'Link to be added',
    countLabel: (n) => `${n} directions`,
    sections: [
      { id: 'b2b-delivery', no: '01', title: 'B2B Solution & Delivery', tagline: "Problems I've worked on.", items: [{ name: 'Requirement analysis, solution design & delivery', slug: 'b2b-delivery' }] },
      { id: 'growth-operations', no: '02', title: 'Independent Site & Growth', tagline: "Problems I've worked on.", items: [{ name: 'Ads, data, conversion flow & coordination', slug: 'growth-operations' }] },
      { id: 'ai-workflow', no: '03', title: 'AI × Workflow', tagline: "Problems I've worked on.", items: [{ name: 'Exploring AI tools in real work workflows', slug: 'ai-workflow' }] },
      { id: 'data-automation', no: '04', title: 'Data × Automation', tagline: "Problems I've worked on.", items: [{ name: 'Excel templates, standard processes & efficiency', slug: 'data-automation' }] },
    ],
  },
}

// 作品方向封面：统一使用人像，具体案例仍在详情页逐步补充。
export const SECTION_COVERS: Record<string, string> = {
  'b2b-delivery': '/works/covers/portfolio-01.png',
  'growth-operations': '/works/covers/portfolio-02.png',
  'ai-workflow': '/works/covers/portfolio-03.png',
  'data-automation': '/works/covers/portfolio-04.png',
}

export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, group) => n + group.items.length, 0)
  return 0
}
