import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import HeartIcon from "@/components/HeartIcon";
import { Sparkles, Heart } from "lucide-react";

const TheBeginning = () => {
  const navigate = useNavigate();

  return (
    <div className="romantic-page">
      <FloatingHearts count={15} />
      
      <PageTransition>
        <div className="romantic-card max-w-3xl">
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="relative">
              <HeartIcon animated size="lg" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-lavender animate-sparkle" />
            </div>
          </div>

          <h1 className="romantic-title animate-fade-in-up-delay-1">
            What We Had… 💗
          </h1>

          <div className="space-y-6 animate-fade-in-up-delay-2">
            <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
              <p className="romantic-text mb-4">
                I don't even know whether what we had was a relationship or not… but honestly, to me, it felt like something so real 😭
              </p>
              
              <p className="romantic-text mb-4">
                I thought of you as my lover… my person… my <span className="text-rose font-semibold">Bangaram</span> 😢💗
              </p>

              <p className="romantic-text mb-4">
                Everything I felt for you was completely genuine. Every moment — when I was happy, sad, irritated, angry — all of it meant something because it was with you 😞❤️
              </p>

              <p className="romantic-text mb-4">
                It was so, so beautiful with you, Bangaram… Beautiful in a way I can't forget… no matter how hard I try 😭💔
              </p>

              <p className="romantic-text mb-4">
                You were my <span className="text-rose font-semibold">first love</span>, my everything… I loved you more than words can explain, Bangaram… so much that it still hurts in a sweet way 😢❤️🥺
              </p>

              <p className="romantic-text mb-0">
                I'm just really happy that I got you in my life… Even if I don't know what to call it… it was special for me, Bangaram… always 😞❤️
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Heart className="w-4 h-4 text-rose fill-rose" />
              <span className="text-sm font-body italic">Every love story is beautiful, but ours is my favorite</span>
              <Heart className="w-4 h-4 text-rose fill-rose" />
            </div>
          </div>

          <div className="mt-10 animate-fade-in-up-delay-3">
            <Button
              variant="romantic"
              size="lg"
              onClick={() => navigate("/our-memories")}
            >
              Our Memories
              <HeartIcon size="sm" />
            </Button>
          </div>
        </div>
      </PageTransition>
    </div>
  );
};

export default TheBeginning;
