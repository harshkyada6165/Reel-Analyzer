/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { 
  Upload, 
  BarChart3, 
  Layers, 
  Zap, 
  Brain, 
  Video, 
  MessageSquare, 
  Share2, 
  Target,
  ChevronRight,
  Loader2,
  AlertCircle,
  Scissors,
  Dna,
  Settings,
  ShieldAlert,
  Search,
  LayoutDashboard,
  FileDown,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";
import { GoogleGenAI } from "@google/genai";
import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { ReportExportButton } from './components/ReportExportButton';
import { ScriptPDF } from './components/ScriptPDF';

import { Toaster, toast } from 'sonner';

// --- Types ---

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const PROMPT = `
  You are an elite short-form content analyst. Deeply analyze the provided video frame-by-frame.
  Your goal is to extract the "Content DNA" - a structured, high-fidelity mapping of the video's viral chemistry.

  Analysis STAGES:
  1. Detailed Frame-by-Frame Pulse
  2. Psychological Hook Analysis
  3. Narrative Structure & Pacing
  4. Visual & Auditory DNA
  5. The "Viral Mechanism" (Why it spreads)
  6. Content DNA Extraction (Structured mapping)
  7. High-Speed Regeneration Formula

  JSON Output Structure:
  {
    "overview": { "topic": "", "category": "", "audience": "", "intention": "", "emotionalTrigger": "", "psychologicalHook": "", "stopScrollingReason": "" },
    "frameByFrame": [
      { "timestamp": "", "visualDescription": "", "cameraAngle": "", "motionIntensity": "", "editingStyle": "", "dopamineTrigger": "", "psychologicalPrinciple": "", "recreationTip": "" }
    ],
    "scriptAnalysis": { "hookStructure": "", "emotionalPacing": "", "ctaPsychology": "", "keyLines": { "strongest": "", "maxRetention": "", "maxCuriosity": "", "maxConversion": "" } },
    "viralityAnalysis": { "shareReason": "", "commentReason": "", "algorithmPush": "", "audienceCluster": "", "archetype": "", "scores": { "hook": 0, "retention": 0, "emotion": 0, "replayValue": 0 } },
    "dna": {
      "hook_type": "",
      "psychological_trigger": [],
      "audience_type": [],
      "emotion_curve": [],
      "storytelling_pattern": "",
      "editing_pattern": [],
      "retention_mechanisms": [],
      "cta_style": "",
      "visual_style": [],
      "speech_style": [],
      "scene_breakdown": [],
      "viral_mechanisms": [],
      "attention_resets": [],
      "content_pacing": "",
      "curiosity_loops": [],
      "engagement_drivers": [],
      "shareability_reason": [],
      "viewer_identity_trigger": [],
      "authority_signals": [],
      "aspiration_elements": [],
      "framework_summary": ""
    },
    "recreationStrategy": { "hooks": [], "retentionTactics": [], "nicheAdaptations": { "realEstate": "", "finance": "", "fashion": "", "education": "", "fitness": "", "restaurants": "", "luxury": "" } },
    "audiencePsychology": { "aspirationTriggers": "", "attentionManipulation": "", "viewerIdentity": "" },
    "finalSummary": { "topReasons": [], "viralMechanism": "", "coreInsight": "", "recreationFormula": "" }
  }

  CRITICAL: Do not use generic descriptions. Extract the deep underlying patterns.
`;

interface ContentDNA {
  hook_type: string;
  psychological_trigger: string[];
  audience_type: string[];
  emotion_curve: string[];
  storytelling_pattern: string;
  editing_pattern: string[];
  retention_mechanisms: string[];
  cta_style: string;
  visual_style: string[];
  speech_style: string[];
  scene_breakdown: any[];
  viral_mechanisms: string[];
  attention_resets: string[];
  content_pacing: string;
  curiosity_loops: string[];
  engagement_drivers: string[];
  shareability_reason: string[];
  viewer_identity_trigger: string[];
  authority_signals: string[];
  aspiration_elements: string[];
  framework_summary: string;
}

interface AnalysisData {
  overview: {
    topic: string;
    category: string;
    audience: string;
    intention: string;
    emotionalTrigger: string;
    psychologicalHook: string;
    stopScrollingReason: string;
  };
  frameByFrame: Array<{
    timestamp: string;
    visualDescription: string;
    cameraAngle: string;
    motionIntensity: string;
    editingStyle: string;
    dopamineTrigger: string;
    psychologicalPrinciple: string;
    recreationTip: string;
  }>;
  scriptAnalysis: {
    hookStructure: string;
    emotionalPacing: string;
    ctaPsychology: string;
    keyLines: {
      strongest: string;
      maxRetention: string;
      maxCuriosity: string;
      maxConversion: string;
    };
  };
  viralityAnalysis: {
    shareReason: string;
    commentReason: string;
    algorithmPush: string;
    audienceCluster: string;
    archetype?: string;
    scores: {
      hook: number;
      retention: number;
      emotion: number;
      replayValue: number;
    };
  };
  dna: ContentDNA;
  recreationStrategy: {
    hooks: string[];
    retentionTactics: string[];
    nicheAdaptations: Record<string, string>;
  };
  audiencePsychology: {
    aspirationTriggers: string;
    attentionManipulation: string;
    viewerIdentity: string;
  };
  finalSummary: {
    topReasons: string[];
    viralMechanism: string;
    coreInsight: string;
    recreationFormula: string;
  };
}

import { supabase } from "./lib/supabase";
import { User } from "@supabase/supabase-js";

// --- Components ---

const AuthOverlay = ({ onLogin, onEmailLogin }: { onLogin: () => void, onEmailLogin: (e: string, p: string, isSignUp: boolean) => void }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSignUp, setIsSignUp] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async () => {
    if (!email || !password) return;
    setLoading(true);
    await onEmailLogin(email, password, isSignUp);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-6 bg-[#0c0c0c] p-8 rounded-3xl border border-white/5">
        <div className="bg-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto shadow-2xl shadow-indigo-600/40 mb-6">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-black text-white tracking-widest uppercase italic">Viral Intelligence</h2>
          <p className="text-slate-500 mt-1 font-mono text-[10px] uppercase tracking-widest">Neural Uplink Authorization</p>
        </div>
        
        <div className="space-y-4 pt-4">
          <button 
            onClick={onLogin}
            className="w-full py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-lg hover:bg-slate-200 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            Authorize via Google
          </button>
          
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
            <div className="h-px bg-white/5 flex-1"></div>
            <span>Or Email Auth</span>
            <div className="h-px bg-white/5 flex-1"></div>
          </div>
          
          <div className="space-y-3">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <input 
              type="password" 
              placeholder="PASSPHRASE"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button 
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-lg hover:bg-indigo-500 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? "Processing..." : isSignUp ? "Initialize Account" : "Access Neural Core"}
            </button>
          </div>
          
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[10px] text-slate-500 hover:text-indigo-400 uppercase tracking-widest underline decoration-white/10 transition-colors mt-4"
          >
            {isSignUp ? "Existing User? Sign In Here" : "New User? Create Account Here"}
          </button>
        </div>
      </div>
    </div>
  );
};

const ViralPerformanceRadar = ({ scores }: { scores: any }) => {
  if (!scores) return null;
  const data = [
    { subject: 'Hook', A: scores.hook || 0, fullMark: 100 },
    { subject: 'Retention', A: scores.retention || 0, fullMark: 100 },
    { subject: 'Emotion', A: scores.emotion || 0, fullMark: 100 },
    { subject: 'Replay', A: scores.replayValue || 0, fullMark: 100 },
    { subject: 'Shareability', A: Math.round(((scores.hook || 0) + (scores.emotion || 0)) / 2), fullMark: 100 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#ffffff10" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
          <Radar
            name="Analysis"
            dataKey="A"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

const RetentionHeatmap = ({ segments }: { segments: any[] }) => {
  if (!segments || !Array.isArray(segments)) return null;
  const data = segments.map((s, i) => ({
    name: `Seg ${i + 1}`,
    intensity: ["High", "Very High", "Moderate"].includes(s.motionIntensity) ? 80 : 40,
    dopamine: s.dopamineTrigger ? 90 : 50,
  }));

  return (
    <div className="h-40 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '8px' }}
            itemStyle={{ color: '#6366f1', fontSize: '10px' }}
            labelStyle={{ color: '#64748b', fontSize: '8px' }}
          />
          <Area type="monotone" dataKey="intensity" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
          <Area type="monotone" dataKey="dopamine" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const Header = ({ analysis, user }: { analysis?: AnalysisData | null; user?: User | null }) => (
  <header className="flex flex-col md:flex-row justify-between items-center bg-[#111112] border border-white/10 rounded-2xl p-4 sticky top-4 z-50 mb-6 backdrop-blur-md">
    <div className="flex items-center gap-4">
      <div className="bg-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shrink-0">VC</div>
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          VIRAL CORE <span className="text-indigo-500 uppercase text-[10px] tracking-widest ml-2 border border-indigo-500/30 px-2 py-0.5 rounded">Lab Analyst v2.4</span>
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          {analysis ? `Reverse-Engineering: ${analysis?.overview?.topic || "Unknown"} (${analysis?.overview?.category || "Neutral"})` : "Strategic Signal Processing Engine"}
        </p>
      </div>
    </div>
    {analysis && (
      <div className="flex gap-6 text-right mt-4 md:mt-0">
        <div>
          <p className="text-[10px] uppercase text-slate-500 tracking-tighter font-semibold">Audience Cluster</p>
          <p className="text-sm font-medium text-white">{analysis.viralityAnalysis?.audienceCluster || "Universal"}</p>
        </div>
        <div className="hidden md:block h-8 w-px bg-white/10"></div>
        <div>
          <p className="text-[10px] uppercase text-slate-500 tracking-tighter font-semibold">Primary Trigger</p>
          <p className="text-sm font-medium text-emerald-400">{analysis.overview?.emotionalTrigger || "Engagement"}</p>
        </div>
      </div>
    )}
  </header>
);

const BentoGridItem = ({ children, className, title, icon: Icon, colorClass = "text-indigo-400" }: { children: React.ReactNode; className?: string; title?: string; icon?: any; colorClass?: string; key?: any }) => (
  <section className={cn("bento-card flex flex-col h-full", className)}>
    {(title || Icon) && (
      <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
        <h2 className={cn("text-[10px] font-bold uppercase tracking-widest flex items-center gap-2", colorClass)}>
          {Icon && <Icon className="w-3 h-3" />}
          {title}
        </h2>
      </div>
    )}
    <div className="flex-grow">
      {children}
    </div>
  </section>
);

const ScoreItem = ({ label, score }: { label: string; score: number }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
      <p className="uppercase">{label}</p>
      <p>{score}</p>
    </div>
    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${score * 10}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-indigo-500 h-full rounded-full" 
      />
    </div>
  </div>
);

const FrameworkLibrary = ({ user, onSelect }: { user: User; onSelect: (f: any) => void }) => {
  const [frameworks, setFrameworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    if (!user) return;
    
    setLoading(true);
    
    const fetchFrameworks = async () => {
      const { data, error } = await supabase
        .from('frameworks')
        .select('*')
        .eq('userId', user.id);
        
      if (error) {
        setLoading(false);
        toast.error(`Failed to load framework library: ${error.message}`);
      } else {
        setFrameworks(data || []);
        setLoading(false);
      }
    };
    
    fetchFrameworks();
  }, [user]);

  if (loading) return <div className="p-12 text-center text-slate-500 font-mono animate-pulse">Scanning Neural Vault...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {frameworks.map(f => (
        <div key={f.id} className="bg-[#111112] border border-white/5 p-6 rounded-2xl hover:border-indigo-500/30 transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Dna className="w-5 h-5 text-indigo-500" />
            </div>
            <span className="text-[8px] font-mono text-slate-600 bg-white/5 px-2 py-1 rounded uppercase tracking-widest">{f.category}</span>
          </div>
          <h3 className="text-sm font-bold text-white mb-2">{f.name}</h3>
          <p className="text-xs text-slate-500 line-clamp-2 mb-4 italic">"{f.dna?.framework_summary}"</p>
          <div className="flex flex-wrap gap-1 mb-6">
            {f.dna?.hook_type && <span className="text-[7px] font-black uppercase text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">Hook: {f.dna.hook_type}</span>}
          </div>
          <button 
            onClick={() => onSelect(f)}
            className="w-full py-2 bg-indigo-600/5 group-hover:bg-indigo-600 text-[10px] font-black text-indigo-400 group-hover:text-white uppercase tracking-widest rounded-lg transition-all"
          >
            Deploy Framework
          </button>
        </div>
      ))}
      {frameworks.length === 0 && (
         <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <Search className="w-10 h-10 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">Neural Vault Empty. Analyze scripts to extract DNA.</p>
         </div>
      )}
    </div>
  );
};

const ScriptStudio = ({ user, framework, onScriptGenerated }: { user: User; framework?: any; onScriptGenerated?: (s: any) => void }) => {
  const [generating, setGenerating] = useState(false);
  const [script, setScript] = useState<any | null>(null);
  
  // Creative Controls State
  const [goal, setGoal] = useState("engagement");
  const [industry, setIndustry] = useState("");
  const [audienceMindset, setAudienceMindset] = useState("");
  const [audienceAge, setAudienceAge] = useState("18-35");
  const [emotion, setEmotion] = useState("Aspiration");
  const [style, setStyle] = useState("Fast-paced viral");
  const [viralMechanic, setViralMechanic] = useState("Curiosity loop");
  const [customRequirements, setCustomRequirements] = useState("");
  const [duration, setDuration] = useState("30-45s");
  const [language, setLanguage] = useState("English");

  const generateScript = async () => {
    if (!industry) return;
    setGenerating(true);
    const toastId = toast.loading("Synthesizing creative vision...");
    try {
      const prompt = `
        You are a World-Class Creative Director & Viral Strategist.
        Generate a high-performance short-form content system (Reel/TikTok/Short).

        CREATIVE DIRECTION:
        - Goal: ${goal}
        - Industry/Niche: ${industry}
        - Target Audience: ${audienceAge} with a ${audienceMindset} mindset
        - Emotional Direction: ${emotion}
        - Content Style: ${style}
        - Viral Mechanic: ${viralMechanic}
        - Duration: ${duration}
        - Language: ${language}
        - Custom Requirements: ${customRequirements}

        ${framework ? `USE THIS CONTENT DNA AS THE FOUNDATION (Mimic pacing and psychology, but adapt to new context):
        - Hook Style: ${framework?.dna?.hook_type || "N/A"}
        - Storytelling: ${framework?.dna?.storytelling_pattern || "N/A"}
        - Viral Mechanism: ${(framework?.dna?.viral_mechanisms || []).join(', ')}
        - Core Psychology: ${framework?.dna?.framework_summary || "N/A"}` : 'Use cutting-edge viral storytelling techniques.'}

        OUTPUT JSON FORMAT (Strictly adhered to):
        {
          "title": "Script Title",
          "hook": "The first 3 seconds of spoken/visual hook",
          "scrollStopper": "Description of the visual disruption in the first 1 second",
          "performanceMetrics": {
            "retentionPotential": "High/Med/Low",
            "hookStrength": 0-100,
            "commercialIntent": 0-100,
            "shareabilityScore": 0-100
          },
          "scenes": [
             { 
               "timing": "0-3s", 
               "visual": "Precise visual direction (shot types, transitions)", 
               "audio": "Voiceover or Text-on-screen", 
               "cameraDirection": {
                 "movement": "e.g. Push in, pan left",
                 "angle": "e.g. Eye level, low angle",
                 "zoom": "e.g. 1.2x at 2s"
               },
               "bRollSuggestions": ["clip idea 1", "clip idea 2"],
               "editingStyle": "Cut type/speed/transition name",
               "pacing": "Fast/Moderate/Slow/Dynamic"
             }
          ],
          "cta": "Primary Call to Action",
          "caption": "Optimized caption with line breaks and hashtags",
          "thumbnailText": "High-CTR thumbnail text",
          "strategyReasoning": "Strategic explanation of why this works for the target audience",
          "variations": {
            "hooks": ["Alt Hook 1", "Alt Hook 2", "Alt Hook 3"],
            "emotionalAngles": ["Alternative Angle 1", "Alternative Angle 2"],
            "ctaStyles": ["Soft CTA", "Hard CTA"]
          },
          "visualMood": {
             "colorGrade": "e.g. Warm/Teal & Orange/Natural",
             "lighting": "e.g. High contrast / Soft window light"
          },
          "musicSuggestion": "Specific music style/vibe/tempo",
          "subtitleStyle": "Description of font/animation style"
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ text: prompt }],
        config: { responseMimeType: "application/json" }
      });

      if (response.text) {
        const cleanText = response.text.replace(/```json\n?|\n?```/g, "").trim();
        const scriptData = JSON.parse(cleanText);
        setScript(scriptData);
        if (onScriptGenerated) onScriptGenerated(scriptData);

        // Save to Supabase for persistent history
        try {
          const { error } = await supabase.from('scripts').insert({
            userId: user.id,
            title: scriptData.title || "Untitled Script",
            industry: industry,
            audience: `${audienceAge} (${audienceMindset || 'Default Mindset'})`,
            content: scriptData,
            frameworkIds: framework ? [framework.id] : []
          });
          if (error) throw error;
        } catch (err: any) {
          console.error("Supabase error:", err);
          throw err;
        }
        toast.success("Neural synthesis complete", { id: toastId });
      }
    } catch (e: any) {
      console.error(e);
      let errMsg = e.message;
      try {
        const parsed = JSON.parse(e.message);
        if (parsed.error) errMsg = parsed.error;
      } catch (err) {}
      toast.error(`Neural synthesis failed: ${errMsg}`, { id: toastId });
    } finally {
      setGenerating(false);
    }
  };

  const downloadAsTxt = () => {
    if (!script) return;
    
    let text = `SCENE-BY-SCENE PRODUCTION SCRIPT: ${script.title}\n`;
    text += `==================================================\n\n`;
    text += `HOOK: "${script.hook}"\n`;
    text += `SCROLL-STOPPER: ${script.scrollStopper}\n\n`;
    text += `SCENE BREAKDOWN:\n`;
    
    script.scenes.forEach((s: any, i: number) => {
      text += `--------------------------------------------------\n`;
      text += `SEGMENT ${i + 1} (${s.timing})\n`;
      text += `PACING: ${s.pacing}\n`;
      text += `VISUAL: ${s.visual}\n`;
      text += `AUDIO: ${s.audio}\n`;
      text += `CAMERA: ${s.cameraDirection.movement} (${s.cameraDirection.angle})\n`;
      text += `EDITING: ${s.editingStyle}\n\n`;
    });
    
    text += `==================================================\n`;
    text += `CTA: ${script.cta}\n\n`;
    text += `CAPTION:\n${script.caption}\n\n`;
    text += `THUMBNAIL TEXT: ${script.thumbnailText}\n\n`;
    text += `STRATEGY REASONING:\n${script.strategyReasoning}\n`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${script.title.replace(/\s+/g, '_')}_Script.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* Creative Direction Panel */}
      <div className="xl:col-span-5 space-y-6">
        <BentoGridItem title="Creative Direction Panel" icon={Settings} colorClass="text-indigo-400">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
            <div className="space-y-4 col-span-full">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Industry / Niche</label>
                <input 
                  type="text" 
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Luxury Real Estate, Fintech, Vegan Fitness"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all placeholder:text-slate-800" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Primary Goal</label>
                <select 
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                >
                  {["Engagement", "Shares", "Lead Generation", "Brand Awareness", "Conversion", "Authority Building", "Trust Building", "Luxury Positioning"].map(g => (
                    <option key={g} value={g.toLowerCase()} className="bg-black">{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Desired Emotion</label>
                <select 
                  value={emotion}
                  onChange={(e) => setEmotion(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                >
                  {["Aspiration", "Urgency", "Curiosity", "Exclusivity", "Trust", "Excitement", "FOMO", "Inspiration", "Nostalgia", "Authority"].map(em => (
                    <option key={em} value={em} className="bg-black">{em}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Script Style</label>
                <select 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                >
                  {["Cinematic", "Raw UGC", "Fast-paced viral", "Luxury Aesthetic", "Minimalist", "Founder-style", "Podcast-style", "Educational"].map(s => (
                    <option key={s} value={s} className="bg-black">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Audience Age</label>
                <select 
                  value={audienceAge}
                  onChange={(e) => setAudienceAge(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                >
                  {["13-17", "18-24", "18-35", "25-44", "45-60", "60+"].map(a => (
                    <option key={a} value={a} className="bg-black">{a}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Viral Mechanic</label>
                <select 
                  value={viralMechanic}
                  onChange={(e) => setViralMechanic(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                >
                  {["Curiosity loop", "Open loop", "Pattern interrupt", "Authority flex", "Emotional reveal", "Transformation", "Myth-busting"].map(m => (
                    <option key={m} value={m} className="bg-black">{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Language</label>
                <input 
                  type="text"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  placeholder="e.g. English, Spanish"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="col-span-full space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Target Mindset / Lifestyle</label>
                <input 
                  type="text" 
                  value={audienceMindset}
                  onChange={(e) => setAudienceMindset(e.target.value)}
                  placeholder="e.g. Wealthy entrepreneurs, busy parents, middle-class investors"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all placeholder:text-slate-800" 
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Custom Requirements & Constraints</label>
                <textarea 
                  value={customRequirements}
                  onChange={(e) => setCustomRequirements(e.target.value)}
                  rows={3}
                  placeholder="e.g. Use the word 'unlocked', avoid the word 'scam', include a specific price point..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition-all placeholder:text-slate-800 resize-none font-mono"
                />
              </div>
            </div>

            <div className="col-span-full pt-4">
              {framework && (
                <div className="mb-6 p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-black text-indigo-400 uppercase mb-1">Applying DNA Framework</p>
                    <p className="text-xs font-bold text-white">{framework.name}</p>
                  </div>
                  <Dna className="w-5 h-5 text-indigo-500/50" />
                </div>
              )}
              <button 
                onClick={generateScript}
                disabled={generating || !industry}
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black uppercase tracking-widest rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/20"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    SYNTHESIZING CREATIVE VISION...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-white" />
                    GENERATE CUSTOM SCRIPT
                  </>
                )}
              </button>
            </div>
          </div>
        </BentoGridItem>
      </div>

      {/* Script Generation Output */}
      <div className="xl:col-span-7">
        <BentoGridItem 
          title="Creative Output Studio" 
          icon={Video} 
          colorClass="text-emerald-400"
          className="relative"
        >
          {script && (
            <div className="absolute top-4 right-4 flex gap-2 z-10">
              <button 
                onClick={downloadAsTxt}
                className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-black text-slate-400 transition-all uppercase tracking-widest"
              >
                <FileText className="w-3.5 h-3.5" />
                Export .TXT
              </button>
              
              <PDFDownloadLink
                document={<ScriptPDF script={script} />}
                fileName={`${script.title.replace(/\s+/g, '_')}_Production_Script.pdf`}
              >
                {({ loading }) => (
                  <button 
                    disabled={loading}
                    className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 border border-indigo-500/30 rounded-lg text-[10px] font-black text-white transition-all uppercase tracking-widest disabled:opacity-50"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    {loading ? "PREPARING..." : "Export .PDF"}
                  </button>
                )}
              </PDFDownloadLink>
            </div>
          )}

          {script ? (
            <div className="space-y-8">
              {/* Top Summary & Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8 space-y-4">
                  <div className="bg-indigo-500/10 p-5 rounded-2xl border border-indigo-500/20">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase mb-2">The Viral Hook</p>
                    <p className="text-xl font-black text-white italic tracking-tight uppercase italic">"{script.hook}"</p>
                  </div>
                  <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20">
                    <p className="text-[10px] font-bold text-emerald-400 uppercase mb-2">Visual Scroll-Stopper</p>
                    <p className="text-xs text-slate-300 font-medium italic">"{script.scrollStopper}"</p>
                  </div>
                </div>
                <div className="md:col-span-4 bg-white/5 p-5 rounded-2xl border border-white/10 space-y-4">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Predictive Performance</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-[8px] font-bold text-slate-600 uppercase">Retention</p>
                        <p className="text-xs font-black text-emerald-400">{script.performanceMetrics.retentionPotential}</p>
                    </div>
                    <div>
                        <p className="text-[8px] font-bold text-slate-600 uppercase">Hook Strength</p>
                        <p className="text-xs font-black text-white">{script.performanceMetrics.hookStrength}%</p>
                    </div>
                    <div>
                        <p className="text-[8px] font-bold text-slate-600 uppercase">Comm. Intent</p>
                        <p className="text-xs font-black text-white">{script.performanceMetrics.commercialIntent}%</p>
                    </div>
                    <div>
                        <p className="text-[8px] font-bold text-slate-600 uppercase">Shareability</p>
                        <p className="text-xs font-black text-white">{script.performanceMetrics.shareabilityScore}%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scene Breakdown */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Procedural Production Blueprint</p>
                  <span className="text-[9px] font-mono text-zinc-500 bg-white/5 px-2 py-0.5 rounded">Target Duration: {duration}</span>
                </div>
                <div className="space-y-3">
                  {script.scenes.map((s: any, i: number) => (
                    <div key={i} className="group flex flex-col md:flex-row gap-4 p-5 bg-white/[0.02] rounded-2xl border border-white/5 hover:bg-white/[0.04] transition-all">
                      <div className="w-24 shrink-0">
                        <span className="text-xs font-mono text-indigo-500 font-bold uppercase tracking-widest">{s.timing}</span>
                        <div className={`mt-2 h-1 w-full rounded-full bg-white/10 overflow-hidden`}>
                           <div className="h-full bg-indigo-500/30" style={{ width: s.pacing === 'Fast' ? '100%' : s.pacing === 'Moderate' ? '60%' : '30%' }} />
                        </div>
                        <p className="text-[8px] text-slate-600 mt-1 uppercase font-bold">{s.pacing} Pacing</p>
                        {s.cameraDirection?.zoom && <p className="text-[8px] text-indigo-400 mt-2 font-mono">Zoom: {s.cameraDirection.zoom}</p>}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                             <p className="text-[9px] font-bold text-slate-500 uppercase mb-2">Visual Instruction</p>
                             <p className="text-[13px] text-slate-200 leading-relaxed font-medium">{s.visual}</p>
                             {s.bRollSuggestions && s.bRollSuggestions.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1">
                                   {s.bRollSuggestions.map((b: string, bi: number) => (
                                      <span key={bi} className="px-1.5 py-0.5 bg-white/5 rounded text-[8px] text-slate-500 border border-white/5 italic">#{b}</span>
                                   ))}
                                </div>
                             )}
                          </div>
                          <div className="bg-white/[0.02] p-3 rounded-xl border border-white/5">
                             <p className="text-[9px] font-bold text-indigo-400/50 uppercase mb-2 italic">Audio / Narration</p>
                             <p className="text-[13px] text-white italic font-serif leading-relaxed">"{s.audio}"</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-6 pt-4 border-t border-white/5">
                           <div className="flex items-center gap-2">
                             <Video className="w-3.5 h-3.5 text-indigo-400" />
                             <div className="flex flex-col">
                                <span className="text-[8px] text-slate-600 uppercase font-black">Camera</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase">{s.cameraDirection.movement} ({s.cameraDirection.angle})</span>
                             </div>
                           </div>
                           <div className="flex items-center gap-2">
                             <Scissors className="w-3.5 h-3.5 text-emerald-400" />
                             <div className="flex flex-col">
                                <span className="text-[8px] text-slate-600 uppercase font-black">Editing</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase">{s.editingStyle}</span>
                             </div>
                           </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advanced Controls & Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="p-5 bg-white/3 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-3">Strategy Reasoning</p>
                    <p className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-indigo-500/20 pl-3">{script.strategyReasoning}</p>
                 </div>
                 <div className="p-5 bg-white/3 rounded-2xl border border-white/5 text-xs">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-3 flex items-center gap-2"><Zap className="w-3 h-3" /> Production Mood</p>
                    <div className="space-y-3">
                       <div>
                          <p className="text-[9px] font-bold text-slate-600 uppercase">Color Grade</p>
                          <p className="text-slate-400">{script.visualMood.colorGrade}</p>
                       </div>
                       <div>
                          <p className="text-[9px] font-bold text-slate-600 uppercase">Lighting Direction</p>
                          <p className="text-slate-400">{script.visualMood.lighting}</p>
                       </div>
                    </div>
                 </div>
                 <div className="p-5 bg-white/3 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-3">Sound & Typography</p>
                    <div className="space-y-3">
                       <div>
                          <p className="text-[9px] font-bold text-slate-600 uppercase">Music Suggestion</p>
                          <p className="text-xs text-slate-400">{script.musicSuggestion}</p>
                       </div>
                       <div>
                          <p className="text-[9px] font-bold text-slate-600 uppercase">Subtitle Design</p>
                          <p className="text-xs text-slate-400">{script.subtitleStyle}</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Variations Engine */}
              <div className="p-8 bg-zinc-950 rounded-3xl border border-white/5 space-y-6">
                 <div className="flex justify-between items-center">
                    <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                       <Layers className="w-3 h-3 text-indigo-400 shadow-sm" /> Multi-Variation Testing Engine
                    </h3>
                    <span className="text-[8px] font-mono text-indigo-500 border border-indigo-500/20 px-2 py-0.5 rounded">AB_VARIATION_ACTIVE</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                       <p className="text-[10px] font-bold text-slate-600 uppercase mb-3 px-1">Alternative Hooks</p>
                       <div className="space-y-2">
                          {script.variations.hooks.map((h: string, i: number) => (
                             <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] text-white/50 italic hover:text-white transition-colors cursor-default">"{h}"</div>
                          ))}
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-600 uppercase mb-3 px-1">Emotional Angles</p>
                       <div className="space-y-2">
                          {script.variations.emotionalAngles.map((a: string, i: number) => (
                             <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] text-white/50 hover:text-white transition-colors cursor-default">{a}</div>
                          ))}
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-slate-600 uppercase mb-3 px-1">Social Distribution</p>
                       <div className="bg-white/3 p-5 rounded-2xl border border-white/5 space-y-4">
                          <div>
                            <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">Thumbnail Headline</p>
                            <p className="text-xs text-indigo-400 font-black italic uppercase tracking-tight">{script.thumbnailText}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">Primary CTA</p>
                            <p className="text-xs text-white font-bold italic">"{script.cta}"</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">AI Optimized Caption</p>
                            <p className="text-[10px] text-slate-500 whitespace-pre-wrap line-clamp-3 hover:line-clamp-none transition-all">{script.caption}</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

            </div>
          ) : (
            <div className="min-h-[500px] flex flex-col items-center justify-center text-slate-700 italic space-y-4">
               <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-800 flex items-center justify-center">
                  <Video className="w-6 h-6 opacity-20" />
               </div>
               <p className="text-sm font-bold uppercase tracking-widest opacity-30">Awaiting Neural synthesis command...</p>
            </div>
          )}
        </BentoGridItem>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedFramework, setSelectedFramework] = useState<any | null>(null);
  const [currentScript, setCurrentScript] = useState<any | null>(null);

  React.useEffect(() => {
    // Handle auth popup redirect completion
    if (window.opener && window.location.hash.includes('access_token')) {
       setTimeout(() => {
          window.opener?.postMessage({ type: 'SUPABASE_AUTH_SUCCESS' }, '*');
          window.close();
       }, 500); // Give Supabase time to process the hash and save the session
    }
    
    // Listen for auth success from popup
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SUPABASE_AUTH_SUCCESS') {
        supabase.auth.getSession().then(({ data: { session } }) => {
          setUser(session?.user || null);
          setLoading(false);
        });
      }
    };
    window.addEventListener('message', handleMessage);

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const emailLogin = async (e: string, p: string, isSignUp: boolean) => {
    const toastId = toast.loading(isSignUp ? "Creating account..." : "Authenticating...");
    try {
      let error;
      if (isSignUp) {
        const res = await supabase.auth.signUp({ email: e, password: p });
        error = res.error;
      } else {
        const res = await supabase.auth.signInWithPassword({ email: e, password: p });
        error = res.error;
      }
      
      if (error) {
        throw error;
      } else {
        toast.success(isSignUp ? "Account created successfully! Check your email if required." : "Authentication successful", { id: toastId });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(`${isSignUp ? 'Signup' : 'Login'} failed: ${err.message}`, { id: toastId });
    }
  };

  const login = async () => {
    const toastId = toast.loading("Authorizing via Google...");
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
          skipBrowserRedirect: true,
        }
      });
      if (error) throw error;
      
      if (data.url) {
         window.open(data.url, 'oauth_popup', 'width=600,height=700');
         toast.info("Please login in the popup window.", { id: toastId });
      }
    } catch (e: any) {
      console.error(e);
      setError("Authorization failed.");
      toast.error(`Authorization failed: ${e.message}`, { id: toastId });
    }
  };

  const saveToLibrary = async () => {
    if (!analysis || !user) return;
    setSaving(true);
    const toastId = toast.loading("Saving framework to Neural Vault...");
    try {
      const { error } = await supabase.from('frameworks').insert({
        userId: user.id,
        name: `${analysis?.overview?.topic || "Reel"} - Framework`,
        category: analysis?.overview?.category || "General",
        dna: analysis?.dna || {},
        rawAnalysis: analysis
      });
      if (error) throw error;
      toast.success("Framework saved to Neural Vault", { id: toastId });
    } catch (err: any) {
      console.error(err);
      setError("Failed to save framework.");
      toast.error(`Failed to save framework: ${err.message}`, { id: toastId });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setAnalyzing(true);
    setError(null);
    const toastId = toast.loading("Ingesting signal and mapping neural DNA...");

    try {
      // Helper to convert file to base64
      const fileToData = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(",")[1]);
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      };

      const base64Data = await fileToData(file);

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { text: PROMPT },
          {
            inlineData: {
              data: base64Data,
              mimeType: file.type
            }
          }
        ],
        config: {
          responseMimeType: "application/json"
        }
      });

      if (!response.text) {
        throw new Error("Empty response from analysis engine.");
      }

      const cleanText = response.text.replace(/```json\n?|\n?```/g, "").trim();
      const data = JSON.parse(cleanText);
      
      setAnalysis(data);
      toast.success("Viral DNA extraction complete", { id: toastId });
    } catch (err: any) {
      console.error(err);
      const message = err.message || "An unexpected error occurred during analysis.";
      setError(message);
      toast.error(`Analysis failed: ${message}`, { id: toastId });
    } finally {
      setAnalyzing(false);
    }
  };

  const tabs = [
    { id: "dashboard", label: "Analysis Lab", icon: LayoutDashboard },
    { id: "frames", label: "Frame DNA", icon: Video },
    { id: "intel", label: "Deep Intelligence", icon: Brain },
    { id: "script", label: "Script Engine", icon: MessageSquare },
    { id: "vault", label: "Framework Library", icon: Search },
  ];

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-indigo-500 animate-pulse font-mono uppercase tracking-widest">Initializing Neural Core...</div>;
  if (!user) return <AuthOverlay onLogin={login} onEmailLogin={emailLogin} />;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans p-6 selection:bg-indigo-500/30">
      <Toaster position="top-right" theme="dark" richColors />
      <div className="max-w-7xl mx-auto">
        <Header analysis={analysis} user={user} />
        {/* Intro Section */}
        <AnimatePresence mode="wait">
          {!analysis && !analyzing && (
            <motion.div 
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-3xl mx-auto text-center py-20"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111112] border border-white/5 text-[10px] font-mono text-zinc-500 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                SYSTEM STATUS: READY_FOR_SIGNAL
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
                REVERSE-ENGINEER <br /> <span className="text-indigo-500">VIRAL CONTENT.</span>
              </h1>
              <p className="text-lg text-slate-500 mb-12 leading-relaxed font-medium">
                Upload any short-form asset to extract the psychological DNA, 
                editing matrix, and retention strategy used by top-tier creators.
              </p>

              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group relative cursor-pointer"
              >
                <div className="absolute -inset-1 bg-indigo-500/20 rounded-3xl blur opacity-25 group-hover:opacity-40 transition-all" />
                <div className="relative bg-[#111112] border border-white/10 rounded-2xl p-12 hover:border-indigo-500/50 transition-all flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-indigo-400" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-white">
                      {file ? file.name : "INPUT_SIGNAL_FILE"}
                    </p>
                    <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">DRAG AND DROP OR CLICK TO INGEST</p>
                  </div>
                  {file && (
                    <button 
                      onClick={handleFileUpload}
                      className="mt-4 px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-2xl shadow-indigo-600/30"
                    >
                      Process Signal
                    </button>
                  )}
                </div>
              </div>
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept="video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </motion.div>
          )}

          {analyzing && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-2xl mx-auto flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin" />
                <div className="absolute inset-4 rounded-full border-b-2 border-purple-500 animate-spin-reverse" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter italic">Analyzing Frame DNA...</h2>
              <div className="space-y-2 w-72 mx-auto font-mono text-[10px] text-slate-600">
                <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                  <span>PHASE_1: MULTIMODAL_INGESTION</span> 
                  <span className="text-emerald-500">COMPLETE</span>
                </div>
                <div className="flex justify-between items-center bg-white/3 p-2 rounded">
                  <span>PHASE_2: NEURAL_MAPPING</span> 
                  <span className="text-indigo-400 animate-pulse">ACTIVE...</span>
                </div>
                <div className="flex justify-between items-center bg-white/2 p-2 rounded">
                  <span>PHASE_3: STRATEGIC_SYNTHESIS</span> 
                  <span>PENDING</span>
                </div>
              </div>
            </motion.div>
          )}

          {analysis && (
            <motion.div 
              key="analysis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-20"
            >
              {/* Tabs */}
              <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
                {tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                      activeTab === idx 
                        ? "bg-indigo-600 text-white" 
                        : "bg-[#111112] text-slate-500 hover:text-slate-200 border border-white/5"
                    )}
                  >
                    <tab.icon className="w-3 h-3" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Bento Content */}
              {activeTab === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
                  {/* Timeline / Frame Sequence */}
                  <div className="md:col-span-8 lg:col-span-7">
                    <BentoGridItem 
                      title="Frame-by-Frame Sequence" 
                      icon={Video}
                    >
                      <div className="space-y-4">
                        {(analysis?.frameByFrame || []).slice(0, 4).map((frame, i) => (
                          <div key={i} className={cn("flex gap-4 items-start p-3 rounded-xl border border-white/5 bg-white/3 transition-all hover:bg-white/5", i === 0 && "border-l-4 border-indigo-500")}>
                            <div className="text-[10px] font-mono text-slate-500 shrink-0 mt-1">{frame?.timestamp || "00:00"}</div>
                            <div>
                               <p className="text-sm font-bold text-slate-200 mb-1">{frame?.psychologicalPrinciple || "Peak Moment"}</p>
                               <p className="text-xs text-slate-400 leading-relaxed">
                                 {frame?.visualDescription || "Visual data processing..."} <span className="text-indigo-400 font-medium italic">[{frame?.dopamineTrigger || "Neutral"}]</span>
                               </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </BentoGridItem>
                  </div>

                  {/* IA Metrics */}
                  <div className="md:col-span-4 lg:col-span-4">
                    <BentoGridItem title="Intelligence Uplink" icon={BarChart3} className="bento-card-indigo border-indigo-500/20">
                      <div className="flex flex-col h-full justify-between gap-4">
                        <ViralPerformanceRadar scores={analysis.viralityAnalysis?.scores} />
                        
                        <div className="space-y-2">
                           <ReportExportButton analysis={analysis} script={currentScript} />
                           
                           <button 
                            onClick={saveToLibrary}
                            disabled={saving}
                            className="w-full p-4 bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl border border-white/10 transition-all disabled:opacity-50"
                           >
                            {saving ? "SAVING..." : "STORE TO NEURAL VAULT"}
                           </button>
                        </div>
                      </div>
                    </BentoGridItem>
                  </div>

                  <div className="md:col-span-4 lg:col-span-4">
                    <BentoGridItem title="Engagement Map" icon={AreaChart} className="bento-card-indigo border-indigo-500/20">
                      <RetentionHeatmap segments={analysis?.frameByFrame || []} />
                      <div className="mt-4 pt-4 border-t border-white/5">
                         <ReportExportButton analysis={analysis} script={currentScript} />
                      </div>
                    </BentoGridItem>
                  </div>

                  <div className="md:col-span-4 lg:col-span-4">
                    <BentoGridItem title="Subconscious Triggers" icon={Brain} className="bento-card-indigo border-indigo-500/20">
                      <div className="space-y-4">
                        <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/10">
                          <p className="text-xs font-bold text-indigo-300 uppercase mb-1">Target Desire</p>
                          <p className="text-[11px] text-slate-300 leading-tight">{analysis.audiencePsychology?.aspirationTriggers || "Not specified"}</p>
                        </div>
                        <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/10">
                          <p className="text-xs font-bold text-indigo-300 uppercase mb-1">Manipulation Mode</p>
                          <p className="text-[11px] text-slate-300 leading-tight">{analysis.audiencePsychology?.attentionManipulation || "General engagement"}</p>
                        </div>
                        <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/10">
                          <p className="text-xs font-bold text-indigo-300 uppercase mb-1">Identity Signal</p>
                          <p className="text-[11px] text-slate-300 leading-tight">{analysis.audiencePsychology?.viewerIdentity || "Universal"}</p>
                        </div>
                      </div>
                    </BentoGridItem>
                  </div>


                   {/* Recreation Strategy Small */}
                   <div className="md:col-span-12">
                    <BentoGridItem title="High-Speed Adaptation" icon={Target} className="bento-card-emerald border-emerald-500/20" colorClass="text-emerald-400">
                      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                         {(analysis.recreationStrategy?.nicheAdaptations ? Object.entries(analysis.recreationStrategy.nicheAdaptations) : []).slice(0, 4).map(([niche, strategy]) => (
                            <div key={niche} className="bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-xl">
                               <p className="text-[10px] font-black text-emerald-500 uppercase mb-1">{niche}</p>
                               <p className="text-[11px] text-slate-300 leading-snug">{strategy}</p>
                            </div>
                         ))}
                      </div>
                    </BentoGridItem>
                  </div>
                </div>
              )}

               {activeTab === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(analysis?.frameByFrame || []).map((frame, i) => (
                      <BentoGridItem 
                        key={i}
                        title={`Segment ${i + 1}: ${frame?.timestamp || "00:00"}`} 
                        icon={Scissors}
                        className={i % 2 === 0 ? "bento-card-indigo border-indigo-500/10" : "bento-card-emerald border-emerald-500/10"}
                      >
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{(frame?.visualDescription || "").substring(0, 30)}...</span>
                            <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-mono text-indigo-400">{frame?.dopamineTrigger || "Process"}</span>
                          </div>
                          <h3 className="text-sm font-bold text-white leading-snug">{frame?.psychologicalPrinciple || "Neural Pulse"}</h3>
                          <p className="text-xs text-slate-400 leading-relaxed italic">"{frame?.visualDescription || "No visual data available"}"</p>
                          <div className="pt-4 border-t border-white/5">
                            <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">Recreation Alpha</p>
                            <p className="text-xs text-slate-300 font-medium leading-relaxed">{frame?.recreationTip || "Analyze core mechanics for reproduction."}</p>
                          </div>
                        </div>
                      </BentoGridItem>
                  ))}
                </div>
              )}

              {/* Other tabs logic */}
                   {activeTab === 2 && (
                     <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <BentoGridItem title="Algorithm Blueprint" icon={Target}>
                              <div className="space-y-4">
                                 <div>
                                    <p className="text-[10px] font-bold text-slate-600 uppercase mb-1 tracking-widest">Viral Mechanism</p>
                                    <p className="text-sm text-slate-200">{analysis?.finalSummary?.viralMechanism || "Data analysis in progress..."}</p>
                                 </div>
                                 <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                                    <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1 tracking-widest">The Core "WHY"</p>
                                    <p className="text-sm text-slate-300 italic">"{analysis?.finalSummary?.coreInsight || "Evaluating viral DNA..."}"</p>
                                 </div>
                              </div>
                           </BentoGridItem>
                           <BentoGridItem title="Attention Resets" icon={Zap}>
                              <div className="flex flex-wrap gap-2">
                                 {(analysis?.dna?.attention_resets || ["Pattern Interrupt", "Visual Shift", "Audio Spike"]).map(r => (
                                    <span key={r} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{r}</span>
                                 ))}
                              </div>
                           </BentoGridItem>
                        </div>
                        <BentoGridItem title="Deep Psychological Mapping" icon={Brain}>
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div>
                                 <p className="text-[10px] font-bold text-slate-600 uppercase mb-4 tracking-widest">Curiosity Loops</p>
                                 <ul className="space-y-3">
                                    {(analysis?.dna?.curiosity_loops || ["Unanswered Question", "Story Gap", "Delayed Reveal"]).map((l, i) => (
                                       <li key={i} className="text-xs text-slate-400 flex gap-2"><div className="w-1 h-1 rounded-full bg-indigo-500 mt-1.5 shrink-0" /> {l || "Evaluating loop mechanics..."}</li>
                                    ))}
                                 </ul>
                              </div>
                              <div>
                                 <p className="text-[10px] font-bold text-slate-600 uppercase mb-4 tracking-widest">Authority Signals</p>
                                 <ul className="space-y-3">
                                    {(analysis?.dna?.authority_signals || ["Expert Tone", "Social Proof", "Visual Status"]).map((s, i) => (
                                       <li key={i} className="text-xs text-slate-400 flex gap-2"><div className="w-1 h-1 rounded-full bg-indigo-500 mt-1.5 shrink-0" /> {s || "Mapping status markers..."}</li>
                                    ))}
                                 </ul>
                              </div>
                              <div>
                                 <p className="text-[10px] font-bold text-slate-600 uppercase mb-4 tracking-widest">Retention DNA</p>
                                 <ul className="space-y-3">
                                    {(analysis?.dna?.retention_mechanisms || ["Micro-transitions", "Pacing Shift", "Overlay Hooks"]).map((m, i) => (
                                       <li key={i} className="text-xs text-slate-400 flex gap-2"><div className="w-1 h-1 rounded-full bg-indigo-500 mt-1.5 shrink-0" /> {m || "Calculating retention curves..."}</li>
                                    ))}
                                 </ul>
                              </div>
                           </div>
                        </BentoGridItem>
                     </div>
                   )}

                   {activeTab === 3 && (
                     <div className="space-y-6">
                        <ScriptStudio user={user} framework={selectedFramework} onScriptGenerated={setCurrentScript} />
                     </div>
                   )}

                   {activeTab === 4 && (
                     <div className="space-y-6">
                        <FrameworkLibrary user={user} onSelect={(f) => {
                          setSelectedFramework(f);
                          setActiveTab(3);
                          toast.info(`Framework "${f.name}" loaded into Script Engine`);
                        }} />
                     </div>
                   )}

              {/* Reset Action */}
              <div className="flex justify-between items-center border-t border-white/10 pt-8 mt-12">
                 <div className="flex gap-4 text-[10px] font-mono text-slate-600 uppercase tracking-tighter">
                   <span>© 2026 VIRAL CORE SYSTEMS</span>
                   <span>ALGO_VER: 8.12.0</span>
                   <span className="text-indigo-500">PRO_MODE_ACTIVE</span>
                 </div>
                 <button 
                  onClick={() => {
                    setAnalysis(null);
                    setFile(null);
                  }}
                  className="px-8 py-2.5 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-zinc-200 transition-all"
                >
                  Terminate & New Signal
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </motion.div>
        )}
      </div>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 mt-12 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-mono uppercase tracking-widest">ViralVantage Intel Labs © 2026</span>
        </div>
        <div className="flex gap-8 text-[10px] font-mono uppercase tracking-tighter text-zinc-500">
          <a href="#">Privacy Protocol</a>
          <a href="#">System Terms</a>
          <a href="#">API Documentation</a>
        </div>
      </footer>
    </div>
  );
}

