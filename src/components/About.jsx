import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, GraduationCap, Calendar, Sparkles } from 'lucide-react';
import GradientText from './GradientText';

const contactItems = [
  { icon: Mail, label: '邮箱', value: '2098540561@qq.com', href: 'mailto:2098540561@qq.com' },
  { icon: Phone, label: '电话', value: '19710988769', href: 'tel:19710988769' },
  { icon: MapPin, label: '位置', value: '山东省青岛市', href: null },
];

const details = [
  { icon: GraduationCap, label: '学校', value: '青岛理工大学' },
  { icon: Calendar, label: '年级', value: '2025 级' },
  { icon: Sparkles, label: '专业', value: '网络空间安全' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="about" className="relative py-32 lg:py-40">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-5xl mx-auto"
        >
          {/* Section label */}
          <p className="text-xs tracking-[0.3em] text-cyan-400/70 uppercase mb-4 font-mono">
            &gt; About
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white/90 mb-14">
            关于<GradientText>我</GradientText>
          </h2>

          {/* Main card */}
          <div className="glass-card-hover p-8 lg:p-12">
            <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-14 items-start">
              {/* 头像区 */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  {/* 头像占位 — 使用渐变圆代替 */}
                  <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-indigo-500/20 border border-white/[0.08] flex items-center justify-center overflow-hidden">
                    <span className="text-5xl lg:text-6xl font-extrabold select-none">
                      <GradientText colors={['#06b6d4', '#3b82f6', '#8b5cf6', '#06b6d4']} animationSpeed={4}>张</GradientText>
</span>
                  </div>
                  {/* 装饰光环 */}
                  <div className="absolute -inset-3 rounded-2xl border border-cyan-500/10 animate-pulse-glow pointer-events-none" />
                </div>
                <span className="text-white/60 text-sm font-mono tracking-wide">Haoxuan Zhang</span>
              </div>

              {/* 内容区 */}
              <div className="space-y-8">
                {/* 简介 */}
                <div>
                  <p className="text-white/60 leading-relaxed text-base lg:text-lg">
                    我是青岛理工大学网络空间安全专业的大一学生。自入学以来，我始终保持着对编程和设计的浓厚兴趣，
                    专注于<span className="text-white/80">前端开发</span>与
                    <span className="text-white/80">UI/UX 设计</span>方向。
                  </p>
                  <p className="text-white/50 leading-relaxed text-base lg:text-lg mt-4">
                    课余时间，我积极参与各类技术社团和开源项目，并通过家教辅导积累了丰富的沟通与教学经验。
                    我相信，优秀的技术不仅在于代码的精妙，更在于对用户体验的深刻理解。
                  </p>
                </div>

                {/* 信息标签 */}
                <div className="flex flex-wrap gap-3">
                  {details.map((d) => (
                    <span
                      key={d.label}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm text-white/50"
                    >
                      <d.icon className="w-3.5 h-3.5 text-cyan-400/60" />
                      <span className="text-white/30">{d.label}:</span>
                      <span className="text-white/70">{d.value}</span>
                    </span>
                  ))}
                </div>

                {/* 分割线 */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

                {/* 联系方式 */}
                <div className="grid sm:grid-cols-3 gap-4">
                  {contactItems.map((item) => (
                    <div key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors duration-300 group"
                        >
                          <item.icon className="w-4 h-4 text-cyan-400/50 group-hover:text-cyan-400 transition-colors" />
                          <div className="min-w-0">
                            <p className="text-[10px] text-white/25 uppercase tracking-wider">{item.label}</p>
                            <p className="text-sm text-white/70 truncate">{item.value}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 p-3 rounded-xl">
                          <item.icon className="w-4 h-4 text-cyan-400/50" />
                          <div className="min-w-0">
                            <p className="text-[10px] text-white/25 uppercase tracking-wider">{item.label}</p>
                            <p className="text-sm text-white/70 truncate">{item.value}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
