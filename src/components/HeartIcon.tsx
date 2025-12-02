import { Heart } from "lucide-react";

interface HeartIconProps {
  className?: string;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
}

const HeartIcon = ({ className = "", animated = false, size = "md" }: HeartIconProps) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  };

  return (
    <Heart
      className={`text-rose fill-rose ${sizeClasses[size]} ${animated ? "animate-heartbeat glow-effect" : ""} ${className}`}
    />
  );
};

export default HeartIcon;
