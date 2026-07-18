import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Mail, Phone, MapPin, Send, Github,
  ExternalLink, Copy, Check, Sparkles
} from 'lucide-react';
import GradientText from './GradientText';
import SpecularButton from './SpecularButton';

const contactCards = [
  {
    icon: Mail,
    label: '电子邮箱',
    value: '2098540561@qq.com',
    href: 'mailto:2098540561@qq.com',
    color: 'from-cyan-500/20 to-blue-500/10',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Phone,
    label: '联系电话',
    value: '19710988769',
    href: 'tel:19710988769',
    color: 'from-blue-500/20 to-indigo-500/10',
    iconColor: 'text-blue-400',
  },
  {
    icon: MapPin,
    label: '所在城市',
    value: '山东省青岛市',
    href: null,
    color: 'from-indigo-500/20 to-purple-500/10',
    iconColor: 'text-indigo-400',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [copied, setCopied] = useState(null);

  const handleCopy = async (text, label) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center py-32 lg:py-40"
    >
      {/* 背景 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-dark-950 via-dark-950 to-dark-900" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-b from-cyan-500/[0.04] via-blue-500/[0.03] to-transparent rounded-full blur-[180px]" />
        {/* 底部网格 */}
        <div
          className="absolute bottom-0 inset-x-0 h-64 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div ref={ref} className="relative z-10 section-container w-full max-w-5xl mx-auto text-center">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.3em] text-cyan-400/70 uppercase mb-4 font-mono"
        >
          &gt; Connect
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl lg:text-5xl font-bold text-white/90 mb-4"
        >
          期待与你的<GradientText>联系</GradientText>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/35 text-base lg:text-lg mb-16 max-w-lg mx-auto"
        >
          如果你对我的经历感兴趣，或是有家教合作需求，欢迎随时联系。
        </motion.p>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-4 lg:gap-6 mb-16"
        >
          {contactCards.map((card) => (
            <div
              key={card.label}
              className="glass-card-hover p-6 lg:p-8 flex flex-col items-center gap-4 text-center"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} border border-white/[0.06] flex items-center justify-center`}
              >
                <card.icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <div>
                <p className="text-[10px] text-white/25 uppercase tracking-wider mb-1">{card.label}</p>
                <p className="text-sm lg:text-base text-white/70 font-medium">{card.value}</p>
              </div>
              {card.href ? (
                <div className="flex gap-2">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-1 text-xs text-cyan-400/60 hover:text-cyan-400 transition-colors"
                  >
                    发送 <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    onClick={() => handleCopy(card.value, card.label)}
                    className="inline-flex items-center gap-1 text-xs text-white/30 hover:text-white/60 transition-colors"
                  >
                    {copied === card.label ? (
                      <>
                        <Check className="w-3 h-3 text-green-400" /> 已复制
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> 复制
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleCopy(card.value, card.label)}
                  className="inline-flex items-center gap-1 text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                  {copied === card.label ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" /> 已复制
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> 复制
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </motion.div>

        {/* Quick send button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="inline-block"
        >
          <SpecularButton
            size="xl"
            radius={9999}
            lineColor="#ffffff"
            baseColor="#06b6d4"
            textColor="#ffffff"
            intensity={2}
            shineSize={18}
            shineFade={45}
            thickness={1.5}
            autoAnimate
            onClick={() => window.location.href = 'mailto:2098540561@qq.com'}
          >
            <Send className="w-4 h-4" />
            发送邮件
          </SpecularButton>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/20"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-cyan-400/40" />
            <span>© 2025 Haoxuan Zhang. Designed & Built with passion.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-cyan-400/60 transition-colors flex items-center gap-1">
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <span className="text-white/[0.06]">|</span>
            <span>青岛理工大学</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
