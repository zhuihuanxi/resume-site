import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2, Palette, Users, Lightbulb,
  FileCode, Layout, Database, GitBranch,
  Figma, Layers, MessagesSquare, Brain
} from 'lucide-react';
import GradientText from './GradientText';

const skillGroups = [
  {
    title: '技术能力',
    icon: Code2,
    items: [
      { icon: FileCode, name: 'HTML / CSS', level: 90, desc: '语义化标签，现代 CSS 布局' },
      { icon: Layout, name: 'JavaScript / React', level: 78, desc: '组件化开发，状态管理' },
      { icon: Database, name: 'Python / C 语言', level: 72, desc: '数据结构基础，脚本编写' },
      { icon: GitBranch, name: 'Git / 版本控制', level: 65, desc: '分支管理，团队协作' },
    ],
  },
  {
    title: '设计 & 工具',
    icon: Palette,
    items: [
      { icon: Figma, name: 'Figma', level: 80, desc: 'UI 设计，原型制作' },
      { icon: Layers, name: 'Tailwind CSS', level: 85, desc: '原子化 CSS，响应式布局' },
      { icon: Palette, name: '设计审美', level: 78, desc: '色彩搭配，排版布局' },
    ],
  },
  {
    title: '软实力',
    icon: Users,
    items: [
      { icon: MessagesSquare, name: '沟通表达', level: 88, desc: '清晰传达复杂概念' },
      { icon: Brain, name: '学习能力', level: 92, desc: '快速掌握新技术栈' },
      { icon: Lightbulb, name: '解决问题', level: 85, desc: '独立思考，善于分析' },
    ],
  },
];

function SkillBar({ name, level, desc, icon: Icon, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
      className="flex items-start gap-4 group"
    >
      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-cyan-500/30 transition-colors duration-300">
        <Icon className="w-3.5 h-3.5 text-cyan-400/60 group-hover:text-cyan-400 transition-colors" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-end justify-between mb-1.5">
          <span className="text-sm text-white/70">{name}</span>
          <span className="text-xs text-cyan-400/60 font-mono">{level}%</span>
        </div>
        {/* 进度条 */}
        <div className="h-1 rounded-full bg-white/[0.04] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${level}%` } : { width: 0 }}
            transition={{ duration: 1, delay: 0.5 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-400/80 to-blue-400/60"
          />
        </div>
        <p className="text-xs text-white/25 mt-1">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-32 lg:py-40">
      {/* 背景 */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-cyan-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container">
        <div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.3em] text-cyan-400/70 uppercase mb-4 font-mono"
          >
            &gt; Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl lg:text-4xl font-bold text-white/90 mb-4"
          >
            个人<GradientText>优势</GradientText>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/35 text-base mb-14 max-w-xl"
          >
            持续学习，全面发展 — 技术硬实力与综合软实力的平衡。
          </motion.p>
        </div>

        {/* Skill grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + gi * 0.1 }}
              className="glass-card p-6 lg:p-8"
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-7">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400/15 to-blue-500/10 border border-cyan-500/10 flex items-center justify-center">
                  <group.icon className="w-4 h-4 text-cyan-400" />
                </div>
                <h3 className="text-base font-semibold text-white/75">{group.title}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-6">
                {group.items.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    index={i}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
