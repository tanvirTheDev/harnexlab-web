/** Project taxonomy (sitemap §2). Hidden categories never render; IoT is hidden at launch. */
export type SubCategory = { slug: string; name: string };
export type Category = { slug: string; name: string; shortName?: string; visible: boolean; subs: SubCategory[] };

export const categories: Category[] = [
  { slug: 'ai-automation', name: 'AI & Automation', visible: true, subs: [
    { slug: 'ai-agents', name: 'AI agents' }, { slug: 'workflow-automation', name: 'Workflow automation' },
    { slug: 'chatbots-voice-ai', name: 'Chatbots & voice AI' }, { slug: 'rag-knowledge-bases', name: 'RAG & knowledge bases' },
    { slug: 'computer-vision-ml', name: 'Computer vision & ML' } ] },
  { slug: 'web-saas', name: 'Web & SaaS', visible: true, subs: [
    { slug: 'saas-platforms', name: 'SaaS platforms' }, { slug: 'e-commerce', name: 'E-commerce' },
    { slug: 'web-apps', name: 'Web apps' }, { slug: 'landing-corporate-sites', name: 'Landing & corporate sites' } ] },
  { slug: 'mobile-apps', name: 'Mobile Apps', shortName: 'Mobile', visible: true, subs: [
    { slug: 'ios', name: 'iOS' }, { slug: 'android', name: 'Android' }, { slug: 'cross-platform', name: 'Cross-platform (Flutter, React Native)' } ] },
  { slug: 'enterprise-systems', name: 'Enterprise Systems', shortName: 'Enterprise', visible: true, subs: [
    { slug: 'erp', name: 'ERP' }, { slug: 'crm', name: 'CRM' }, { slug: 'pos-inventory', name: 'POS & inventory' }, { slug: 'hr-payroll', name: 'HR & payroll' } ] },
  { slug: 'cloud-security', name: 'Cloud & Security', visible: true, subs: [
    { slug: 'aws-azure-architecture', name: 'AWS & Azure architecture' }, { slug: 'devops-cicd', name: 'DevOps & CI/CD' },
    { slug: 'cybersecurity', name: 'Cybersecurity' }, { slug: 'migration', name: 'Migration' } ] },
  { slug: 'design', name: 'Design', visible: true, subs: [
    { slug: 'ui-ux', name: 'UI/UX' }, { slug: 'branding', name: 'Branding' }, { slug: 'design-systems', name: 'Design systems' } ] },
  { slug: 'iot', name: 'IoT', visible: false, subs: [
    { slug: 'devices-sensors', name: 'Devices & sensors' }, { slug: 'real-time-monitoring', name: 'Real-time monitoring' } ] },
];

export const industries = [
  { slug: 'healthcare', name: 'Healthcare' },
  { slug: 'manufacturing-garments', name: 'Manufacturing & garments' },
  { slug: 'real-estate', name: 'Real estate' },
  { slug: 'fintech', name: 'Fintech' },
  { slug: 'edtech', name: 'Edtech' },
  { slug: 'retail-e-commerce', name: 'Retail & e-commerce' },
  { slug: 'logistics', name: 'Logistics' },
  { slug: 'blockchain-web3', name: 'Blockchain & Web3' },
  { slug: 'b2b-services', name: 'B2B services' },
] as const;

export const visibleCategories = categories.filter((c) => c.visible);
