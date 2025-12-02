import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

interface FloatingIconProps {
  icon: LucideIcon ;
  delay: number;
  radius: number;
  angle: number;
  color: string;
  size?: number;
}

export function FloatingIcon({
  icon,
  delay,
  radius,
  angle,
  color,
  size = 40,
}: FloatingIconProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate position based on angle and radius
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius - 40; // Offset upward to float above like thoughts

  const renderIcon = () => {
    
      const Icon = icon as LucideIcon;
      return <Icon className="w-full h-full" />;
    
  };

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
      }}
      initial={{ x, y, opacity: 0, scale: 0 }}
      animate={{
        x: [x, x * 1.1, x],
        y: [y, y * 1.1, y],
        opacity: 1,
        scale: isHovered ? 1.3 : 1,
        // rotate: isHovered ? 360 : 0,
      }}
      transition={{
        x: {
          duration: 4,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
        y: {
          duration: 4,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
        opacity: { duration: 0.5, delay },
        scale: {
          duration: 0.3,
          type: "spring",
          stiffness: 300,
        },
        rotate: {
         
        },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.3, zIndex: 50 }}
    >
      <motion.div
        className={`relative cursor-pointer`}
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
        }}
        animate={
          {
          }
        }
        transition={{
          rotateY: { duration: 0.8, ease: "easeInOut" },
        }}
      >
        <div
          className={`w-full h-full rounded-2xl bg-gradient-to-br p-3 shadow-lg border border-white/20 backdrop-blur-sm`}
        >
          <div className="w-full h-full text-white">
            {renderIcon()}
          </div>
        </div>
        {isHovered && (
          <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} blur-xl opacity-60`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}