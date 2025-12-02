import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import HeartIcon from "@/components/HeartIcon";
import { Music, VolumeX, Volume2, Infinity, RefreshCw } from "lucide-react";

const ForeverWithYou = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element for ambient romantic music
    audioRef.current = new Audio("i_wanna_be_yours.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="romantic-page">
      <FloatingHearts count={25} />

      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 bg-card/80 backdrop-blur-sm rounded-full shadow-soft hover:shadow-glow transition-all duration-300 hover:scale-110 border border-rose-light/30"
        aria-label={isMuted ? "Play music" : "Mute music"}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-rose" />
        ) : (
          <Volume2 className="w-5 h-5 text-rose" />
        )}
      </button>

      <PageTransition>
        <div className="romantic-card">
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="relative">
              <HeartIcon animated size="lg" />
              <Infinity className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-6 text-lavender" />
            </div>
          </div>

          <h1 className="romantic-title animate-fade-in-up-delay-1">
            Forever With You
          </h1>

          <div className="space-y-6 animate-fade-in-up-delay-2">
            <p className="romantic-text">
              chinnu last ki osthey i geniunely love youu raaa i did not fake or plan anything nanna true ga love chesa 😭😭😭 nuvvey inka comfortable avvaledhu raa asala avvadaniki ippudu we won't be nearby asala ,nuvvemo move on aipothav easy antav emo chinnu easy oo kaadho oo thelidu nanna asala aa time ochinappudu try chestha le chinnu move on :
              <span className="text-rose font-semibold"> I am completely in love with you.</span>
            </p>

            <div className="p-8 bg-card/70 rounded-3xl backdrop-blur-sm border border-rose-light/30 shadow-glow my-8">
              <p className="font-display text-xl md:text-2xl text-foreground leading-relaxed">
                "In all the world, there is no heart for me like yours.
                In all the world, there is no love for you like mine."
              </p>
              <p className="text-sm text-muted-foreground mt-4 font-body"></p>
            </div>

            <p className="romantic-text">
              Thank you for being you. Thank you for loving me. Thank you for making every day an adventure worth living.
            </p>

            <div className="flex items-center justify-center gap-2 text-rose">
              <HeartIcon size="sm" />
              <span className="font-display text-lg">With all my love, forever and always
                I LOVE YOUU BUJJII CHITTTII WINEEEE BANGARAMMMM  😭❤️❤️💕
              </span>
              <HeartIcon size="sm" />
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-3">
            <Button
              variant="romantic"
              size="lg"
              onClick={() => navigate("/")}
            >
              <RefreshCw className="w-5 h-5" />
              Restart the Journey
            </Button>

            <Button
              variant="romantic-outline"
              size="lg"
              onClick={toggleMusic}
            >
              <Music className="w-5 h-5" />
              {isMuted ? "Play Music" : "Pause Music"}
            </Button>
          </div>
        </div>
      </PageTransition>
    </div>
  );
};

export default ForeverWithYou;
