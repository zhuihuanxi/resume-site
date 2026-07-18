import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Clock, Star, Users, Target, Award, Zap } from 'lucide-react';
import GradientText from './GradientText';

const projects = [
  {
    title: '初中数学一对一辅导',
    subtitle: '2024.03 — 至今',
    description:
      '为初三学生提供系统性数学辅导，制定个性化学习计划。学生成绩从班级中游提升至前十名，数学单科平均提分 25+。',
    tags: ['初中数学', '一对一', '提分显著'],
    icon: Target,
    highlights: [
      { icon: Star, text: '学生成绩提升 25+ 分' },
      { icon: Clock, text: '累计辅导 120+ 课时' },
    ],
  },
  {
    title: '小学全科作业辅导',
    subtitle: '2023.10 — 2024.06',
    description:
      '负责两名小学生的课后作业辅导与学习习惯培养。通过趣味化教学方式激发学生学习兴趣，帮助养成良好的自主学习能力。',
    tags: ['小学全科', '作业辅导', '习惯养成'],
    icon: BookOpen,
    highlights: [
      { icon: Users, text: '同时辅导 2 名学生' },
      { icon: Star, text: '家长满意度 100%' },
    ],
  },
  {
    title: '高中信息技术补习',
    subtitle: '2024.09 — 至今',
    description:
      '为高一学生提供信息技术课程辅导，涵盖 Python 编程基础、算法入门等内容。结合自身专业知识，帮助学生建立编程思维。',
    tags: ['Python', '算法入门', '高中信息'],
    icon: Zap,
    highlights: [
      { icon: Award, text: '学生获校级编程竞赛二等奖' },
      { icon: Clock, text: '每周 2 课时，持续进行中' },
    ],
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="glass-card-hover p-6 lg:p-8 flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/15 to-blue-500/10 border border-cyan-500/10 flex items-center justify-center">
          <project.icon className="w-5 h-5 text-cyan-400" />
        </div>
        <span className="text-xs text-white/25 font-mono whitespace-nowrap">{project.subtitle}</span>
      </div>

      {/* Title */}
      <h3 className="text-lg lg:text-xl font-semibold text-white/85 mb-3">{project.title}</h3>

      {/* Description */}
      <p className="text-white/45 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

      {/* Highlights */}
      <div className="flex flex-wrap gap-3 mb-5">
        {project.highlights.map((h, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 text-xs text-cyan-400/70"
          >
            <h.icon className="w-3 h-3" />
            {h.text}
          </span>
        ))}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.04]">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-[11px] rounded-md bg-white/[0.03] border border-white/[0.05] text-white/40"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-32 lg:py-40">
      {/* 背景光晕 */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container">
        <div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.3em] text-cyan-400/70 uppercase mb-4 font-mono"
          >
            &gt; Experience
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl lg:text-4xl font-bold text-white/90 mb-4"
          >
            家教<GradientText>经历</GradientText>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/35 text-base mb-14 max-w-xl"
          >
            通过家教实践，我不仅帮助了学生成长，也锻炼了自己的沟通能力与责任心。
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
