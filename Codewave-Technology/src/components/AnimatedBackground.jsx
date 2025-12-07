import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";

const float = keyframes`
  0% { transform: translate3d(0,0,0) scale(1); }
  50% { transform: translate3d(20px,-20px,0) scale(1.05); }
  100% { transform: translate3d(0,0,0) scale(1); }
`;

const Wrap = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  background: #0b0f17;
`;

const Blob = styled(motion.div)`
  position: absolute;
  width: ${p => p.size || 450}px;
  height: ${p => p.size || 450}px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: ${float} ${p => p.dur || 24}s ease-in-out infinite;
  background: radial-gradient(circle at 30% 30%, ${p => p.c1}, ${p => p.c2});
`;

export default function AnimatedBackground() {
  return (
    <Wrap>
      <Blob c1="#5ee7ff" c2="#2563eb" size={500} style={{ top: "-10%", left: "60%" }} />
      <Blob c1="#a78bfa" c2="#7c3aed" size={600} dur={28} style={{ bottom: "-20%", left: "-5%" }} />
      <Blob c1="#34d399" c2="#059669" size={400} dur={22} style={{ bottom: "10%", right: "10%" }} />
    </Wrap>
  );
}
