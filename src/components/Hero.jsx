import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import GradientText from './GradientText';
import SpecularButton from './SpecularButton';
import Prism from './Prism';
import ShinyText from './ShinyText';

/* ============================================
   Canvas particle system — 科技感粒子背景
   ============================================ */
function useParticleCanvas(canvasRef) {
  const animRef = useRef(null);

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

    // 粒子配置
    const PARTICLE_COUNT = 100;
    const CONNECT_DIST = 140;
    const particles = [];

    class Particle {
      constructor() {
        this.reset(true);
      }
      reset(init) {
        this.x = init ? Math.random() * W : Math.random() * W;
        this.y = init ? Math.random() * H : Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.r = Math.random() * 1.8 + 0.6;
        this.opacity = Math.random() * 0.5 + 0.2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < -20) this.x = W + 20;
        if (this.x > W + 20) this.x = -20;
        if (this.y < -20) this.y = H + 20;
        if (this.y > H + 20) this.y = -20;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // 连线
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);
}

/* ============================================
   Hero Section
   ============================================ */
export default function Hero() {
  const canvasRef = useRef(null);
  useParticleCanvas(canvasRef);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 视频背景 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-20"
        src="/bg-video.mp4"
      />

      {/* Prism WebGL 棱镜背景 */}
      <div className="absolute inset-0 z-[1]">
        <Prism
          animationType="3drotate"
          glow={0.9}
          scale={4.5}
          height={3}
          baseWidth={5}
          noise={0.4}
          bloom={1.2}
          timeScale={0.3}
          hueShift={0.15}
          colorFrequency={1.2}
        />
      </div>

      {/* 粒子 Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[2]"
      />

      {/* 暗色遮罩 */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-dark-950/50 via-dark-950/30 to-dark-950 pointer-events-none" />

      {/* 内容 */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 section-container text-center py-20"
      >
        {/* 标签 */}
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/[0.04] text-cyan-400 text-xs tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            青岛理工大学 · 在校大学生
          </span>
        </motion.div>

        {/* 大标题 */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight mb-6"
        >
          <span className="text-white/90">你好，我是</span>
          <br />
          <GradientText colors={['#06b6d4', '#3b82f6', '#8b5cf6', '#06b6d4']} animationSpeed={6}>张浩轩</GradientText>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-white/40 font-light max-w-2xl mx-auto mb-10 text-balance leading-relaxed"
        >
          网络空间安全专业在读，热衷于
          <ShinyText text="前端开发" color="#9ca3af" shineColor="#06b6d4" speed={3} />
          与
          <ShinyText text="用户体验设计" color="#9ca3af" shineColor="#06b6d4" speed={3} direction="right" />
          。追求代码之美，探索技术与艺术的交汇点。
        </motion.p>

        {/* CTA 按钮组 */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">
          <SpecularButton
            size="lg"
            radius={9999}
            lineColor="#06b6d4"
            baseColor="#1e293b"
            intensity={1.5}
            shineSize={15}
            shineFade={50}
            thickness={1.2}
            autoAnimate
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            探索我的经历
          </SpecularButton>
          <SpecularButton
            size="lg"
            radius={9999}
            lineColor="#ffffff"
            baseColor="#06b6d4"
            textColor="#ffffff"
            intensity={2}
            shineSize={18}
            shineFade={45}
            thickness={1.5}
            autoAnimate
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Mail className="w-4 h-4" />
            联系我
          </SpecularButton>
        </motion.div>

        {/* 位置 */}
        <motion.div
          variants={item}
          className="mt-16 flex items-center justify-center gap-2 text-white/25 text-sm"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>中国 · 青岛</span>
        </motion.div>
      </motion.div>

      {/* 底部渐变过渡 */}
      <div className="absolute bottom-0 inset-x-0 z-[3] h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
    </section>
  );
}
