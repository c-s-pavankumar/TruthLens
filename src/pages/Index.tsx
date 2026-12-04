import { useState } from "react";
import { NewsInput } from "@/components/truthlens/NewsInput";
import { PredictionResultCard } from "@/components/truthlens/PredictionResult";
import { ModelMetrics } from "@/components/truthlens/ModelMetrics";
import { HowItWorks } from "@/components/truthlens/HowItWorks";
import { HistoryPanel, addToHistory } from "@/components/truthlens/HistoryPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, BarChart3, Cpu, History, Sparkles } from "lucide-react";
import { predictNews } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import type { PredictionResult, InputMode } from "@/lib/api";

const TABS = [
  { value: "detect", gradient: "from-blue-600 to-cyan-500 shadow-glow-primary" },
  { value: "metrics", gradient: "from-cyan-500 to-blue-600 shadow-glow-secondary" },
  { value: "how", gradient: "from-purple-600 to-blue-600 shadow-glow-accent" },
  { value: "history", gradient: "from-emerald-600 to-teal-500 shadow-medium" },
] as const;

const Index = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [activeTab, setActiveTab] = useState("detect");
  const { toast } = useToast();
  const activeTabIndex = Math.max(0, TABS.findIndex((t) => t.value === activeTab));
  const activeTabGradient = TABS[activeTabIndex]?.gradient ?? TABS[0].gradient;

  const handleAnalyze = async (text: string, mode: InputMode) => {
    setIsProcessing(true);
    setResult(null);

    try {
      const prediction = await predictNews(text, mode);
      setResult(prediction);
      addToHistory(text, prediction.prediction, prediction.confidence);
      setActiveTab("detect");

      const modeLabel = mode === "headline" ? "Headline" : "Article";
      toast({
        title: prediction.prediction === "REAL"
          ? `✅ ${modeLabel} Verified — Real`
          : prediction.prediction === "SUSPICIOUS"
          ? `⚠️ ${modeLabel} Suspicious`
          : `🚨 ${modeLabel} Flagged — Fake`,
        description: `Confidence: ${prediction.confidence}%${
          prediction.detected_language === 'kn' ? ' · Translated from Kannada' : ''
        }`,
      });
    } catch (error: any) {
      console.error("Prediction error:", error);
      toast({
        title: "Analysis Failed",
        description: error.message || "Could not connect to the backend. Make sure the Flask server is running.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Mesh */}
      <div className="fixed inset-0 bg-gradient-mesh pointer-events-none opacity-60" />

      {/* Subtle Slowly Moving Gradient Blobs */}
      <div className="fixed -top-12 -left-12 w-80 h-80 md:w-[26rem] md:h-[26rem] bg-blue-500/15 rounded-full blur-3xl animate-blob-1 pointer-events-none" />
      <div className="fixed bottom-10 -right-12 w-80 h-80 md:w-[28rem] md:h-[28rem] bg-cyan-400/15 rounded-full blur-3xl animate-blob-2 pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 w-72 h-72 md:w-96 md:h-96 bg-purple-500/12 rounded-full blur-3xl animate-blob-3 pointer-events-none" />

      <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        {/* Hero Header */}
        <div className="text-center mb-12 md:mb-16 space-y-5 animate-card-enter">
          <div className="inline-flex items-center justify-center relative group animate-hero-float">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-cyan-400 to-purple-500 rounded-3xl blur-xl opacity-55 group-hover:opacity-90 transition-opacity duration-500 animate-pulse-glow" />
            <div className="relative w-18 h-18 md:w-20 md:h-20 p-4 rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 flex items-center justify-center shadow-glow-primary transition-transform duration-300 group-hover:scale-105">
              <ShieldCheck className="w-9 h-9 md:w-10 md:h-10 text-white" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 bg-clip-text text-transparent animate-gradient-x">
                TruthLens
              </span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-cyan-400 animate-subtitle-fade">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
              <span className="text-xs md:text-sm font-semibold uppercase tracking-wider">Deep Learning Fake News Detection</span>
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
            </div>
          </div>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-subtitle-fade">
            Detect misinformation instantly with <span className="text-primary font-semibold">Naive Bayes Classification</span> and <span className="text-secondary font-semibold">NLP preprocessing</span>. Powered by PyTorch.
          </p>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="relative grid w-full max-w-2xl mx-auto grid-cols-4 mb-10 h-12 md:h-14 bg-card/70 backdrop-blur-md border-2 border-primary/20 p-1 rounded-xl shadow-medium overflow-hidden">
            {/* Smooth Sliding Active Tab Indicator */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-lg bg-gradient-to-r ${activeTabGradient} transition-transform duration-300 ease-out`}
              style={{ transform: `translateX(${activeTabIndex * 100}%)` }}
            />
            <TabsTrigger
              value="detect"
              className="relative z-10 flex items-center gap-1.5 rounded-lg bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none hover:text-foreground hover:bg-background/50 transition-all duration-300 text-xs md:text-sm"
            >
              <ShieldCheck className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="font-semibold hidden sm:inline">Detect</span>
            </TabsTrigger>
            <TabsTrigger
              value="metrics"
              className="relative z-10 flex items-center gap-1.5 rounded-lg bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none hover:text-foreground hover:bg-background/50 transition-all duration-300 text-xs md:text-sm"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="font-semibold hidden sm:inline">Metrics</span>
            </TabsTrigger>
            <TabsTrigger
              value="how"
              className="relative z-10 flex items-center gap-1.5 rounded-lg bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none hover:text-foreground hover:bg-background/50 transition-all duration-300 text-xs md:text-sm"
            >
              <Cpu className="w-4 h-4" />
              <span className="font-semibold hidden sm:inline">How It Works</span>
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="relative z-10 flex items-center gap-1.5 rounded-lg bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-white data-[state=active]:shadow-none hover:text-foreground hover:bg-background/50 transition-all duration-300 text-xs md:text-sm"
            >
              <History className="w-4 h-4" />
              <span className="font-semibold hidden sm:inline">History</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="detect" className="space-y-10">
            <div>
              <NewsInput onAnalyze={handleAnalyze} isProcessing={isProcessing} />
            </div>

            {result && (
              <div>
                <PredictionResultCard result={result} />
              </div>
            )}
          </TabsContent>

          <TabsContent value="metrics" className="animate-card-enter">
            <ModelMetrics />
          </TabsContent>

          <TabsContent value="how" className="animate-card-enter">
            <HowItWorks />
          </TabsContent>

          <TabsContent value="history" className="animate-card-enter">
            <HistoryPanel />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-20 text-center text-sm text-muted-foreground/60 space-y-1 pb-8">
          <p className="font-semibold text-muted-foreground/80">TruthLens — Data Mining Project</p>
          <p>Built with Naive Bayes • NLTK • React • Flask • Inshorts DB</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
