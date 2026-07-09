import { useEffect } from "react";
import { motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { DoodleArrowUp, DoodleArrowDown, CircularBadge } from "@/components/doodles";

/**
 * Hero — 1:1 port of the static prototype (`../mimik_creations_website/`):
 * huge-text clamp(4rem,12vw,11rem) @ 900/0.85/-3px, glass cards overlapping
 * the headline, and the script.js cursor parallax (cards drift against the
 * mouse at speeds 30/60, doodles with it at 60/90).
 */
const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  // Cursor offset from viewport centre, in px (script.js parallax source)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX - window.innerWidth / 2);
      my.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduceMotion, mx, my]);

  const card1X = useTransform(mx, (v) => -v / 30);
  const card1Y = useTransform(my, (v) => -v / 30);
  const card2X = useTransform(mx, (v) => -v / 60);
  const card2Y = useTransform(my, (v) => -v / 60);
  const doodle1X = useTransform(mx, (v) => v / 60);
  const doodle1Y = useTransform(my, (v) => v / 60);
  const doodle2X = useTransform(mx, (v) => v / 90);
  const doodle2Y = useTransform(my, (v) => v / 90);

  return (
    <section
      id="hero"
      className="relative min-h-[60vh] md:min-h-[80vh] py-20 md:py-0 flex items-center justify-center overflow-hidden px-[5%] text-center"
    >
      <div className="relative flex w-full max-w-[1200px] items-center justify-center self-stretch">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-[2] font-display font-black uppercase text-foreground leading-[0.85] tracking-[-1px] md:tracking-[-3px] text-[clamp(2.75rem,12vw,11rem)]"
        >
          <span className="text-primary">#</span>WE CREATE
          <br />
          BRANDS THAT
          <br />
          STAND OUT
        </motion.h1>

        {/* Floating glass cards — real services, real stats */}
        <motion.div
          style={{ x: card1X, y: card1Y }}
          className="hidden lg:block absolute top-[20%] left-[15%] z-[3]"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="glass-card w-[220px] p-5 text-center -rotate-[5deg] transition-transform duration-300 hover:rotate-0 hover:scale-105"
          >
            <div className="mx-auto mb-[15px] flex h-20 w-20 items-center justify-center rounded-[20px] bg-mimik-blue text-[2.5rem]">
              <span role="img" aria-label="Brand identity">🚀</span>
            </div>
            <h3 className="font-display text-[1.1rem] font-bold mb-[5px] text-foreground">Brand Identity</h3>
            <p className="text-[0.8rem] text-foreground/80">100+ Projects</p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: card2X, y: card2Y }}
          className="hidden lg:block absolute bottom-[15%] right-[20%] z-[3]"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="glass-card w-[220px] p-5 text-center rotate-[8deg] transition-transform duration-300 hover:rotate-0 hover:scale-105"
          >
            <div className="mx-auto mb-[15px] flex h-20 w-20 items-center justify-center rounded-[20px] bg-primary text-[2.5rem]">
              <span role="img" aria-label="Web development">💻</span>
            </div>
            <h3 className="font-display text-[1.1rem] font-bold mb-[5px] text-foreground">Web Dev</h3>
            <p className="text-[0.8rem] text-foreground/80">Performance Optimised</p>
          </motion.div>
        </motion.div>

        {/* Doodle arrows */}
        <motion.div
          style={{ x: doodle1X, y: doodle1Y }}
          className="hidden lg:block absolute top-[15%] right-[18%] z-[4] pointer-events-none"
        >
          <DoodleArrowUp className="w-[120px] h-[120px] text-primary" />
        </motion.div>
        <motion.div
          style={{ x: doodle2X, y: doodle2Y }}
          className="hidden lg:block absolute bottom-[10%] left-[22%] z-[4] pointer-events-none"
        >
          <DoodleArrowDown className="w-[100px] h-[100px] text-primary" />
        </motion.div>

        {/* Spinning badge → Our Work (prototype: 120px disc, 15s spin) */}
        <Link
          to="/our-work"
          aria-label="View our work"
          className="hidden lg:block absolute bottom-[25%] right-[10%] z-[5] h-[120px] w-[120px] transition-transform duration-300 hover:scale-110"
        >
          <CircularBadge className="h-full w-full [animation-duration:15s]" />
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
