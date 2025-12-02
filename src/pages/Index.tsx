import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import HeartIcon from "@/components/HeartIcon";
import { Sparkles } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="romantic-page">
      <FloatingHearts count={20} />
      
      <PageTransition>
        <div className="romantic-card">
          <div className="flex justify-center mb-10 animate-fade-in-up">
            <div className="relative">
              <HeartIcon animated size="lg" />
              <Sparkles className="absolute -top-3 -right-3 w-8 h-8 text-lavender animate-sparkle" />
              <Sparkles className="absolute -bottom-3 -left-3 w-6 h-6 text-peach animate-sparkle" style={{ animationDelay: "1s" }} />
            </div>
          </div>

          <div className="space-y-8 animate-fade-in-up-delay-1">
            <div className="p-8 bg-card/70 rounded-3xl backdrop-blur-sm border border-rose-light/30 shadow-soft">
              <p className="font-display text-xl md:text-2xl text-foreground leading-relaxed mb-6">
                🌸 "I know this might sound cringe…
                <br />
                or you may feel like 'why is this so extra?' — but I wanted to make something special for you." 🌸
              </p>
              
              <p className="font-display text-lg md:text-xl text-muted-foreground leading-relaxed italic">
                ✨ "So… here it is. Made purely for you.
                <br />
                Let's dive in." ✨
              </p>
            </div>
          </div>

          <div className="mt-12 animate-fade-in-up-delay-2">
            <Button
              variant="romantic"
              size="lg"
              onClick={() => navigate("/the-beginning")}
              className="text-xl px-12 py-6 h-auto"
            >
              <Sparkles className="w-6 h-6" />
              Let's Dive In
              <Sparkles className="w-6 h-6" />
            </Button>
          </div>

          <div className="mt-8 animate-fade-in-up-delay-3">
            <p className="text-sm text-muted-foreground font-body">
              Made with all my love 💗
            </p>
          </div>
        </div>
      </PageTransition>
    </div>
  );
};

export default Index;
