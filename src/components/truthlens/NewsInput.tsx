import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, FileText, Newspaper, Trash2, Languages } from "lucide-react";
import type { InputMode } from "@/lib/api";

interface NewsInputProps {
  onAnalyze: (text: string, mode: InputMode) => void;
  isProcessing: boolean;
}

const SAMPLE_HEADLINE_REAL = `RBI keeps repo rate unchanged at 6.5% for seventh consecutive time`;
const SAMPLE_HEADLINE_FAKE = `BREAKING: Scientists discover cure for all cancers, government hiding it!`;

const SAMPLE_ARTICLE_REAL = `The Federal Reserve on Wednesday raised its benchmark interest rate by a quarter percentage point, continuing its campaign to cool inflation that remains well above its 2% target. The central bank also signaled that it expects to keep raising rates in coming months. The decision was widely expected by financial markets and came as recent economic data showed that inflation, while declining, is still elevated. Fed Chair Jerome Powell said the economy continues to show resilience, though he acknowledged recent banking turmoil could tighten credit conditions.`;
const SAMPLE_ARTICLE_FAKE = `BREAKING: Scientists at CERN have accidentally opened a portal to another dimension during a routine particle experiment! The portal, which appeared as a glowing purple vortex in the main laboratory, remained open for approximately 47 seconds before researchers managed to shut it down. Three scientists who were standing near the portal claim they saw "strange creatures" on the other side. The government is desperately trying to cover this up but we have EXCLUSIVE footage!! Share before this gets deleted!!!`;

export const NewsInput = ({ onAnalyze, isProcessing }: NewsInputProps) => {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<InputMode>("article");

  const isHeadline = mode === "headline";

  // Minimum: 3 words for headline, 20 chars for article
  const isValid = isHeadline
    ? text.trim().split(/\s+/).filter(Boolean).length >= 3
    : text.trim().length >= 20;

  const handleAnalyze = () => {
    if (isValid) onAnalyze(text.trim(), mode);
  };

  const handleModeChange = (newMode: InputMode) => {
    setMode(newMode);
    setText("");
  };

  const sampleReal    = isHeadline ? SAMPLE_HEADLINE_REAL    : SAMPLE_ARTICLE_REAL;
  const sampleFake    = isHeadline ? SAMPLE_HEADLINE_FAKE    : SAMPLE_ARTICLE_FAKE;
  const placeholder   = isHeadline
    ? "Paste or type a news headline here... (supports ಕನ್ನಡ Kannada)"
    : "Paste or type a full news article here... (supports ಕನ್ನಡ Kannada)";
  const minHint       = isHeadline ? "Minimum 3 words required" : "Minimum 20 characters required";
  const showMinHint   = isHeadline
    ? text.trim().split(/\s+/).filter(Boolean).length < 3 && text.length > 0
    : text.length > 0 && text.length < 20;

  return (
    <div className="max-w-4xl mx-auto animate-card-enter">
      <div className="bg-card/85 backdrop-blur-md rounded-3xl shadow-medium hover:shadow-hard border-2 border-primary/20 p-6 sm:p-8 md:p-10 space-y-6 hover:border-blue-500/35 hover:-translate-y-0.5 transition-all duration-300">

        {/* Header */}
        <div className="space-y-3">
          <h2 className="text-2xl md:text-3xl font-display font-bold flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-glow-primary">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Analyze News
            </span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Detect misinformation using just a <strong>headline</strong> or a full <strong>article</strong>
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-2 p-1.5 bg-muted/70 rounded-xl border border-border w-fit">
          <button
            id="mode-headline"
            type="button"
            onClick={() => handleModeChange("headline")}
            disabled={isProcessing}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ease-out ${
              isHeadline
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-muted-foreground hover:text-foreground hover:bg-background/70"
            }`}
          >
            <Newspaper className="w-4 h-4 transition-transform duration-300" />
            Headline
          </button>
          <button
            id="mode-article"
            type="button"
            onClick={() => handleModeChange("article")}
            disabled={isProcessing}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ease-out ${
              !isHeadline
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "text-muted-foreground hover:text-foreground hover:bg-background/70"
            }`}
          >
            <FileText className="w-4 h-4 transition-transform duration-300" />
            Full Article
          </button>
        </div>

        {/* Kannada hint — always shown */}
        <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
          <Languages className="w-4 h-4 shrink-0" />
          <span>
            Supports <strong>Kannada (ಕನ್ನಡ)</strong> — your {isHeadline ? 'headline' : 'article'} will be auto-translated to English before analysis.
          </span>
        </div>

        {/* Textarea */}
        <div className="space-y-3">
          <textarea
            id="news-text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            disabled={isProcessing}
            rows={isHeadline ? 3 : 8}
            className="w-full resize-none rounded-xl border-2 border-border bg-background/85 backdrop-blur-sm p-4 text-base focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:shadow-[0_0_24px_rgba(59,130,246,0.28)] focus:outline-none transition-all duration-300 placeholder:text-muted-foreground/50"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {text.length} characters • {text.trim().split(/\s+/).filter(Boolean).length} words
            </span>
            {showMinHint && (
              <span className="text-destructive">{minHint}</span>
            )}
          </div>
        </div>

        {/* Sample Buttons */}
        <div className="flex flex-wrap gap-3">
          <span className="text-sm text-muted-foreground self-center font-medium">Try samples:</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setText(sampleReal)}
            disabled={isProcessing}
            className="border-2 border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 hover:border-emerald-500 rounded-lg font-semibold"
          >
            📰 Real {isHeadline ? "Headline" : "Article"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setText(sampleFake)}
            disabled={isProcessing}
            className="border-2 border-red-500/30 text-red-500 hover:bg-red-500/10 hover:border-red-500 rounded-lg font-semibold"
          >
            🚨 Fake {isHeadline ? "Headline" : "Article"}
          </Button>
          {text.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setText("")}
              disabled={isProcessing}
              className="text-muted-foreground hover:text-destructive rounded-lg"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </div>

        {/* Analyze Button */}
        <Button
          id="analyze-button"
          onClick={handleAnalyze}
          disabled={isProcessing || !isValid}
          className="group w-full h-14 text-lg font-bold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_100%] bg-[position:0%_50%] hover:bg-[position:100%_50%] shadow-glow-primary hover:shadow-glow-secondary hover:scale-[1.02] active:scale-[0.99] transition-all duration-500 ease-out rounded-xl disabled:opacity-60 disabled:hover:scale-100"
        >
          {isProcessing ? (
            <span className="inline-flex items-center gap-3">
              <span className="relative inline-flex items-center justify-center w-6 h-6">
                <span className="absolute inset-0 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <Loader2 className="w-4 h-4 animate-spin" />
              </span>
              <span>Analyzing {isHeadline ? "Headline" : "Article"}...</span>
            </span>
          ) : (
            <span className="inline-flex items-center">
              <Sparkles className="w-6 h-6 mr-2 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              Detect Fake News
            </span>
          )}
        </Button>
      </div>
    </div>
  );
};
