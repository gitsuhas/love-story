import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FloatingHearts from "@/components/FloatingHearts";
import PageTransition from "@/components/PageTransition";
import HeartIcon from "@/components/HeartIcon";
import { Sparkles, Eye, Smile, Heart, Flame, User } from "lucide-react";

const YouAreBeautiful = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"beauty" | "personality" | "spicy">("beauty");

  const tabs = [
    { id: "beauty" as const, label: "Your Beauty", icon: Eye },
    { id: "personality" as const, label: "Your Personality", icon: Heart },
    { id: "spicy" as const, label: "A Little Spicy 😘", icon: Flame },
  ];

  return (
    <div className="romantic-page">
      <FloatingHearts count={25} />

      <PageTransition>
        <div className="romantic-card max-w-4xl">
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="relative">
              <HeartIcon animated size="lg" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-lavender animate-sparkle" />
              <Sparkles className="absolute -bottom-2 -left-2 w-5 h-5 text-peach animate-sparkle" style={{ animationDelay: "1s" }} />
            </div>
          </div>

          <h1 className="romantic-title animate-fade-in-up-delay-1">
            Everything About You Is Beautiful ❤️
          </h1>

          {/* Photo Frame Placeholder */}
          <div className="animate-fade-in-up-delay-1 mb-8">
            <div className="w-48 h-48 mx-auto rounded-2xl border-4 border-rose/30 bg-card/50 backdrop-blur-sm shadow-glow flex items-center justify-center overflow-hidden">
              <div className="text-center p-4">
                <User className="w-16 h-16 text-rose/40 mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">Your beautiful photo here 💕</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center gap-2 mb-8 animate-fade-in-up-delay-2 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-body text-sm transition-all duration-300 ${activeTab === tab.id
                  ? "bg-gradient-to-r from-rose to-lavender text-primary-foreground shadow-glow"
                  : "bg-card/60 text-muted-foreground hover:bg-card/80 border border-rose-light/30"
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="animate-fade-in-up-delay-2">
            {activeTab === "beauty" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft hover:shadow-glow transition-all duration-300">
                    <Eye className="w-8 h-8 text-rose mb-3 mx-auto" />
                    <h3 className="font-display text-lg text-foreground mb-2">Your Beautiful Eyes 👀</h3>
                    <p className="text-sm text-muted-foreground font-body">
                      aa kallu chinnu abhaaa asala entha baguntay chinnu pedha kallu eskoni chusthav asala aa cute look kopam look abhaaaaa superrrr 😍
                    </p>
                  </div>

                  <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft hover:shadow-glow transition-all duration-300">
                    <span className="text-3xl block mb-3">👃</span>
                    <h3 className="font-display text-lg text-foreground mb-2">Your Cute Nose</h3>
                    <p className="text-sm text-muted-foreground font-body">
                      ala kalla kindha chinna mukku cute ga mukku pudaka abhaa chinnu asala mukku pudaka tho ammayilu chaala rare chinnu i like nose rings asala nuvvaithe keka bangaram 🥺💗
                    </p>
                  </div>

                  <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft hover:shadow-glow transition-all duration-300">
                    <Smile className="w-8 h-8 text-lavender mb-3 mx-auto" />
                    <h3 className="font-display text-lg text-foreground mb-2">Your Lovely Smile 😊</h3>
                    <p className="text-sm text-muted-foreground font-body">
                      abhaaa inka aa smile chinnu adhi inko ethu asala aa navvu chusthu undipovachu chinnu entha baguntadhi chinnu aa smile pls smile everytime raa chaala baguntav aa pedhalu raaa asala chusthene mathu ekkesthadi entha smooth untay nanna aa lips chudadaniki💕
                    </p>
                  </div>

                  <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft hover:shadow-glow transition-all duration-300">
                    <span className="text-3xl block mb-3">🎵</span>
                    <h3 className="font-display text-lg text-foreground mb-2">Your Sweet Voice</h3>
                    <p className="text-sm text-muted-foreground font-body">
                      aa voice chinnu sachipovachu gonthu vini ni mata vinagaane asala edo magic chinnu aa voice tho singing nuvvu thitte thittulu 😭❤️
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "personality" && (
              <div className="space-y-4">
                <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft">
                  <Heart className="w-8 h-8 text-rose mb-3 mx-auto fill-rose" />
                  <h3 className="font-display text-xl text-foreground mb-3">selfcare 💗</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    The way you care about your body your personality chusi nerchukovachu chinnu chaala mandhi🥺
                  </p>
                </div>

                <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft">
                  <Sparkles className="w-8 h-8 text-lavender mb-3 mx-auto" />
                  <h3 className="font-display text-xl text-foreground mb-3">Your Caring Nature 💕</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    The way you check up on me, the way you worry, the way you show love through little things… you make everyone around you feel so special and loved (only sometimes that too😭)❤️
                  </p>
                </div>

                <div className="p-6 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft">
                  <span className="text-3xl block mb-3">✨</span>
                  <h3 className="font-display text-xl text-foreground mb-3">How You Make My Life Better</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    chinnu this is important raaa like nuvvu rakamundhu em ledu chinnu asala nothing tinnama padukunama game adukunana anime chusana anthey rod single bathuku manadhi but nuvvu enter ayyaka life lo cute moments happy moments romantic moments everything with youuu everything i got raaa i learned asala chaala💗
                  </p>
                </div>
              </div>
            )}

            {activeTab === "spicy" && (
              <div className="space-y-4">
                <div className="p-6 bg-gradient-to-br from-rose/10 to-lavender/10 rounded-2xl backdrop-blur-sm border border-rose/30 shadow-glow">
                  <Flame className="w-8 h-8 text-rose mb-3 mx-auto" />
                  <p className="text-foreground font-body leading-relaxed text-lg mb-4">
                    Chinnu… you don't even know what you do to me 😏💗
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
                    <p className="text-muted-foreground font-body leading-relaxed">
                      🔥 chinnu asala ni figure chusaka i cant even think anything chinnu antha blank mind😍
                    </p>
                  </div>

                  <div className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
                    <p className="text-muted-foreground font-body leading-relaxed">
                      🔥 nii nadaka aa confidence grace aa walk lo abha inka back ninchi chusthey pichodni aipotha chinnu asala entha baguntav banagrammm 😭❤️
                    </p>
                  </div>

                  <div className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
                    <p className="text-muted-foreground font-body leading-relaxed">
                      🔥 aaa curves antava inka asala no words chinnu perfect chinnu like picture perfect asala 😍🥺
                    </p>
                  </div>

                  <div className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
                    <p className="text-muted-foreground font-body leading-relaxed">
                      🔥 You are irresistible in the most beautiful way. Every single part of you is absolutely stunning 💕
                    </p>
                  </div>

                  <div className="p-5 bg-card/60 rounded-2xl backdrop-blur-sm border border-rose-light/30 shadow-soft text-left">
                    <p className="text-muted-foreground font-body leading-relaxed">
                      🔥 night fits aithe inko ethu asala ala food thiskodaniki ochinappudu return velletappudu chinnu i cant tell raa asala em cheppalenu neeku eppudu call chesi cheptha about those butterflies eyes chinnuuuu matalu ravatledu raa naaku asala 😭😍
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-rose/10 rounded-xl text-center mt-4">
                  <p className="text-rose font-display text-lg italic">
                    You're not just beautiful — you're dangerously beautiful 😘💗
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 animate-fade-in-up-delay-3">
            <Button
              variant="romantic"
              size="lg"
              onClick={() => navigate("/forever-with-you")}
            >
              Final Message
              <HeartIcon size="sm" />
            </Button>
          </div>
        </div>
      </PageTransition>
    </div>
  );
};

export default YouAreBeautiful;
