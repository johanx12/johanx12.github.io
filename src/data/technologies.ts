import type { Technology, TechLevel, TechCategory } from '../types/content.ts';

/**
 * Levels: 'practical' only where verifiable from this very project/environment
 * (Astro, TS, Tailwind, Git, Linux, Bash, HTML/CSS/JS). Everything else is
 * 'pending' (hidden) until the owner classifies it — see docs/CONTENT.md.
 */
const t = (id: string, name: string, category: TechCategory, level: TechLevel = 'pending'): Technology =>
  ({ id, name, category, level });

export const technologies: Technology[] = [
  t('python', 'Python', 'language'),
  t('java', 'Java', 'language'),
  t('javascript', 'JavaScript', 'language', 'practical'),
  t('typescript', 'TypeScript', 'language', 'practical'),
  t('php', 'PHP', 'language'),
  t('dart', 'Dart', 'language'),
  t('sql', 'SQL', 'language'),
  t('bash', 'Bash', 'language', 'practical'),
  t('html', 'HTML', 'language', 'practical'),
  t('css', 'CSS', 'language', 'practical'),
  t('spring-boot', 'Spring Boot', 'framework'),
  t('flask', 'Flask', 'framework'),
  t('flutter', 'Flutter', 'framework'),
  t('nodejs', 'Node.js', 'framework'),
  t('glassfish', 'GlassFish', 'framework'),
  t('astro', 'Astro', 'framework', 'practical'),
  t('tailwind', 'Tailwind CSS', 'framework', 'practical'),
  t('postgresql', 'PostgreSQL', 'database'),
  t('mysql', 'MySQL', 'database'),
  t('git', 'Git', 'tooling', 'practical'),
  t('github', 'GitHub', 'tooling'),
  t('linux', 'Linux', 'tooling', 'practical'),
  t('windows', 'Windows', 'tooling'),
  t('docker', 'Docker', 'tooling'),
  t('packet-tracer', 'Cisco Packet Tracer', 'tooling'),
  t('android', 'Android', 'tooling'),
  t('rest', 'APIs REST', 'tooling'),
  t('llm', 'LLM integration', 'ai'),
  t('multi-agent', 'Multi-agent systems', 'ai'),
  t('ai-automation', 'AI automation', 'ai'),
  t('voice', 'Voice processing', 'ai'),
  t('model-apis', 'Model APIs', 'ai'),
];
