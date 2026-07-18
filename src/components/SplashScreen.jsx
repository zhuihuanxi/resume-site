import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GradientText from './GradientText';

/* Canvas 科技感网格扫描线 */
function ScanLines() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let y = 0;
    let anim;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // 水平扫描线
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < H; i += 4) {
        const alpha = Math.abs(Math.sin((i + y * 0.3) * 0.02)) * 0.08;
        ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(W, i);
        ctx.stroke();
      }

      // 高亮扫描线
      const scanY = (y * 2) % H;
      const gradient = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0)');
      gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.12)');
      gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, scanY - 30, W, 60);

      y++;
      anim = requestAnimationFrame(draw);
    };
    anim = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(anim);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState('init'); // init → reveal → done
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // 阶段1: 短暂展示 → 阶段2: 文字出现
    const t1 = setTimeout(() => setPhase('reveal'), 400);
    // 阶段3: 消失
    const t2 = setTimeout(() => setDismissed(true), 2800);
    const t3 = setTimeout(() => onComplete?.(), 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-dark-950 flex items-center justify-center overflow-hidden"
        >
          <ScanLines />

          {/* 中央光晕 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none" />

          {/* 四角装饰线 */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-12 left-12 w-16 h-[1px] bg-gradient-to-r from-cyan-400/40 to-transparent" />
            <div className="absolute top-12 left-12 w-[1px] h-16 bg-gradient-to-b from-cyan-400/40 to-transparent" />
            <div className="absolute top-12 right-12 w-16 h-[1px] bg-gradient-to-l from-cyan-400/40 to-transparent" />
            <div className="absolute top-12 right-12 w-[1px] h-16 bg-gradient-to-b from-cyan-400/40 to-transparent" />
            <div className="absolute bottom-12 left-12 w-16 h-[1px] bg-gradient-to-r from-cyan-400/40 to-transparent" />
            <div className="absolute bottom-12 left-12 w-[1px] h-16 bg-gradient-to-t from-cyan-400/40 to-transparent" />
            <div className="absolute bottom-12 right-12 w-16 h-[1px] bg-gradient-to-l from-cyan-400/40 to-transparent" />
            <div className="absolute bottom-12 right-12 w-[1px] h-16 bg-gradient-to-t from-cyan-400/40 to-transparent" />
          </div>

          {/* 内容 */}
          <div className="relative z-10 text-center">
            {/* Logo 标记 */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={phase === 'reveal' ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
              className="mx-auto mb-8 w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-[0_0_60px_rgba(6,182,212,0.5)]"
            >
              <span className="text-3xl font-extrabold text-white">张</span>
            </motion.div>

            {/* 姓名 */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={phase === 'reveal' ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="text-4xl lg:text-5xl font-bold tracking-wide mb-3"
            >
              <GradientText colors={['#06b6d4', '#3b82f6', '#8b5cf6', '#06b6d4']} animationSpeed={6}>张浩轩</GradientText>
            </motion.h1>

            {/* 副标题 */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={phase === 'reveal' ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
              className="text-white/30 text-sm lg:text-base tracking-[0.3em] font-mono"
            >
              青岛理工大学 · 网络空间安全
            </motion.p>

            {/* 进度指示 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={phase === 'reveal' ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-12 flex justify-center"
            >
              <motion.div
                animate={{ width: ['0%', '100%'] }}
                transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
                className="h-[1px] w-40 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
