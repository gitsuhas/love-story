import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import HeartIcon from "@/components/HeartIcon";
import { Sun, Moon, Phone, Coffee, Heart, Stars } from "lucide-react";

const OurMemories = () => {
  const navigate = useNavigate();

  const memories = [
    {
      icon: Sun,
      title: "Morning Wake-ups",
      text: "The way I used to wake you up in the mornings… those cute sleepy \"hmm\" sounds you made… aaahhh Chinnu, I still remember everything 😭💗"
    },
    {
      icon: Phone,
      title: "Our Calls",
      text: "Our video calls, our normal calls… whether it was 2 minutes or 2 hours, every call felt like magic with you, bangaram 😢❤️"
    },
    {
      icon: Coffee,
      title: "Our Food Adventures",
      text: "Our tiffins in TRS… Lunch in GST, in mess, or literally anywhere… Evening pani puri, snacks in GST… All those tiny moments somehow became the biggest memories for me 😭💕"
    },
    {
      icon: Stars,
      title: "Those Evenings",
      text: "And then dinners… Me getting you back to your hostel… You coming down in those cute, sexy night fits… Looking so adorable and so beautiful at the same time… 😍❤️🥺"
    },
    {
      icon: Moon,
      title: "Night Calls",
      text: "Our night calls… Sleeping while talking… Me telling you stupid stories so you could fall asleep… And then when you finally slept… me just staring at your cute sleepy face on the call… Aaahh bangaram… those moments hit so deep 😭💗"
    }
  ];

  return (
    <div className="romantic-page">
      <FloatingHearts count={12} />

      <PageTransition>
        <div className="romantic-card max-w-4xl">
          <div className="flex justify-center gap-4 mb-8 animate-fade-in-up">
            <Sun className="w-8 h-8 text-peach float-animation" style={{ animationDelay: "0s" }} />
            <HeartIcon animated size="lg" />
            <Moon className="w-8 h-8 text-lavender float-animation" style={{ animationDelay: "0.5s" }} />
          </div>

          <h1 className="romantic-title animate-fade-in-up-delay-1">
            Our Memories, My Chinnu ❤️
          </h1>

          <div className="space-y-4 animate-fade-in-up-delay-2">
            {memories.map((memory, index) => (
              <div
                key={index}
                className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left hover:shadow-glow transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-rose/10 rounded-xl">
                    <memory.icon className="w-6 h-6 text-rose" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg text-foreground mb-2">{memory.title}</h3>
                    <p className="text-muted-foreground font-body leading-relaxed">{memory.text}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="p-6 bg-card/70 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-center mt-6">
              <p className="romantic-text mb-2">
                I swear Chinnu, the way I adored you — from your front… from your back… everything about you looked perfect to me 😍❤️🥺
              </p>
              <p className="text-rose font-display text-lg italic">
                entha andam banagram... aaaa cuteness … aaa sexy figure … all in one banagram nuvvu anni asala
              </p>
            </div>

            <div className="p-4 bg-card/50 rounded-xl text-center">
              <p className="romantic-text mb-0 italic">
                There is so much I want to say… Chaala undi cheppalani… But words end… feelings don't 😞❤️
              </p>
              <p className="text-rose font-semibold mt-2">
                Serious ga, I'm going to miss you so, so much, bangarammmmm… More than you'll ever understand 😭💔❤️
              </p>
            </div>
          </div>

          <div className="mt-10 animate-fade-in-up-delay-3">
            <Button
              variant="romantic"
              size="lg"
              onClick={() => navigate("/you-are-beautiful")}
            >
              What I Love About You
              <HeartIcon size="sm" />
            </Button>
          </div>
        </div>
      </PageTransition>
    </div>
  );
};

export default OurMemories;
