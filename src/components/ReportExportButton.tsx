import React, { useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { IntelligenceReport } from './IntelligenceReport';
import { FileDown, Loader2, Share2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface ReportExportButtonProps {
  analysis: any;
  script: any;
}

export const ReportExportButton = ({ analysis, script }: ReportExportButtonProps) => {
  const [showConfig, setShowConfig] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [collectorName, setCollectorName] = useState("");

  const data = {
    analysis,
    script,
    metadata: {
      brandName: brandName || "Strategic Client",
      creatorName: analysis?.overview?.topic || "Elite Creator",
      date: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setShowConfig(!showConfig)}
        className="w-full flex items-center justify-center gap-2 p-4 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-500/20 transition-all border border-indigo-400/20 active:scale-95"
      >
        <FileDown className="w-4 h-4" />
        EXPORT_INTELLIGENCE_REPORT
      </button>

      <AnimatePresence>
        {showConfig && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 bottom-full mb-4 w-80 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6 z-50 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -z-10" />
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Export Configuration
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Agency/Client Name</label>
                <input 
                  type="text" 
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Acme Creative"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none transition-all placeholder:text-slate-800" 
                />
              </div>

              <div className="pt-2">
                <PDFDownloadLink
                  document={<IntelligenceReport data={data} />}
                  fileName={`Intelligence_Report_${(analysis?.overview?.topic || "Report").replace(/\s+/g, '_')}.pdf`}
                  className="w-full"
                >
                  {({ blob, url, loading, error }) => {
                    if (error) {
                      toast.error("Failed to generate PDF report");
                    }
                    return (
                      <button 
                        disabled={loading}
                        onClick={() => {
                          if (!loading && !error) {
                            toast.success("Intelligence report generated");
                            setShowConfig(false);
                          }
                        }}
                        className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/20"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            COMPILING_NEURAL_DOC...
                          </>
                        ) : (
                          <>
                            <FileDown className="w-4 h-4" />
                            GENERATE FINAL PDF
                          </>
                        )}
                      </button>
                    );
                  }}
                </PDFDownloadLink>
              </div>
              
              <p className="text-[9px] text-slate-500 text-center uppercase font-bold tracking-tighter">
                McKinsey-Grade Strategic Insight • Proprietary DNA Mapping
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
