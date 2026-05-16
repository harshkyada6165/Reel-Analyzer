import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';

// Register fonts if needed, but standard ones are safer for a start
// Font.register({ family: 'Inter', src: '...' });

// Styles and layout for the report
const styles = StyleSheet.create({
  page: {
    padding: 50,
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
  },
  coverPage: {
    flex: 1,
    padding: 60,
    justifyContent: 'center',
    backgroundColor: '#0a0a0c',
    color: '#ffffff',
  },
  coverHeader: {
    borderLeft: '4pt solid #6366f1',
    paddingLeft: 20,
    marginBottom: 40,
  },
  coverTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: -1,
  },
  coverSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  metaGrid: {
    marginTop: 100,
    borderTop: '0.5pt solid #334155',
    paddingTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 7,
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  metaValue: {
    fontSize: 10,
    color: '#f8fafc',
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    borderBottom: '1pt solid #f1f5f9',
    paddingBottom: 15,
  },
  logo: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1e1b4b',
    letterSpacing: 2,
  },
  sectionHeader: {
    marginTop: 25,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  accentLine: {
    flex: 1,
    height: '1pt',
    backgroundColor: '#e2e8f0',
  },
  card: {
    backgroundColor: '#f8fafc',
    padding: 15,
    borderRadius: 6,
    marginBottom: 12,
    border: '0.5pt solid #e2e8f0',
  },
  blueCard: {
    backgroundColor: '#f5f3ff',
    borderLeft: '3pt solid #7c3aed',
  },
  text: {
    fontSize: 10,
    color: '#334155',
    lineHeight: 1.6,
    marginBottom: 6,
  },
  bold: {
    fontWeight: 'bold',
    color: '#0f172a',
  },
  label: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  scoreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  scoreItem: {
    width: '23%',
    padding: 12,
    backgroundColor: '#ffffff',
    border: '1pt solid #f1f5f9',
    borderRadius: 8,
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4f46e5',
  },
  scoreLabel: {
    fontSize: 7,
    color: '#64748b',
    marginTop: 6,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  sceneItem: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: '#ffffff',
    border: '0.5pt solid #f1f5f9',
    borderRadius: 6,
  },
  sceneHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badge: {
    fontSize: 8,
    backgroundColor: '#e0e7ff',
    color: '#4338ca',
    padding: '2 8',
    borderRadius: 4,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 50,
    right: 50,
    fontSize: 8,
    textAlign: 'center',
    color: '#94a3b8',
    borderTop: '0.5pt solid #f1f5f9',
    paddingTop: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridHalf: {
    width: '48%',
  }
});

interface ReportData {
  analysis: any;
  script: any;
  metadata: {
    creatorName: string;
    brandName: string;
    date: string;
  };
}

export const IntelligenceReport = ({ data }: { data: ReportData }) => {
  const { analysis, script, metadata } = data;

  if (!analysis) return null;

  return (
    <Document title={`Intelligence Report - ${metadata.creatorName}`}>
      {/* Cover Page */}
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.coverHeader}>
          <Text style={styles.coverSubtitle}>Neural Vault • Strategic Intelligence</Text>
          <Text style={styles.coverTitle}>CONTENT DNA{"\n"}STRATEGY BRIEF</Text>
        </View>
        
        <View style={{ width: 40, height: 4, backgroundColor: '#6366f1', marginBottom: 20 }} />
        <Text style={{ fontSize: 10, color: '#94a3b8', maxWidth: 300, lineHeight: 1.5 }}>
          A proprietary analysis of viral mechanisms, retention architecture, and psychological performance triggers for high-growth video content.
        </Text>

        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Client / Brand</Text>
            <Text style={styles.metaValue}>{metadata.brandName}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Subject Entity</Text>
            <Text style={styles.metaValue}>{metadata.creatorName}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Filing Date</Text>
            <Text style={styles.metaValue}>{metadata.date}</Text>
          </View>
        </View>

        <View style={{ position: 'absolute', bottom: 60, left: 60 }}>
          <Text style={{ fontSize: 8, color: '#334155', letterSpacing: 2 }}>STRICTLY CONFIDENTIAL • AI-DRIVEN INSIGHT</Text>
        </View>
      </Page>

      {/* Overview & Performance Matrix */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.logo}>CONTENT_INTELLIGENCE_OS</Text>
          <Text style={{ fontSize: 8, color: '#94a3b8' }}>STRATEGY REPORT v2.4</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Performance Matrix</Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.scoreGrid}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{analysis.viralityAnalysis?.scores?.hook || 0}%</Text>
            <Text style={styles.scoreLabel}>HOOK SCORE</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{analysis.viralityAnalysis?.scores?.retention || 0}%</Text>
            <Text style={styles.scoreLabel}>RETENTION</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{analysis.viralityAnalysis?.scores?.emotion || 0}%</Text>
            <Text style={styles.scoreLabel}>EMOTIONAL INTENSITY</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreValue}>{analysis.viralityAnalysis?.scores?.replayValue || 0}%</Text>
            <Text style={styles.scoreLabel}>REPLAY RATE</Text>
          </View>
        </View>

        <View style={[styles.card, styles.blueCard]}>
          <Text style={styles.label}>Executive Insight</Text>
          <Text style={[styles.text, styles.bold]}>{analysis.finalSummary?.coreInsight}</Text>
        </View>

        <View style={styles.grid}>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Viral Archetype</Text>
            <Text style={[styles.text, styles.bold, { color: '#6366f1' }]}>{analysis.viralityAnalysis?.archetype}</Text>
            <Text style={[styles.text, { fontSize: 8 }]}>{analysis.viralityAnalysis?.description}</Text>
          </View>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Viral Mechanisms</Text>
            {(analysis.finalSummary?.topReasons || []).map((r: string, i: number) => (
              <Text key={i} style={[styles.text, { fontSize: 8 }]}>• {r}</Text>
            ))}
          </View>
        </View>

        <Text style={styles.footer}>© 2026 AI Content Studio | Strategic Intelligence Division</Text>
      </Page>

      {/* Psychology & DNA */}
      <Page size="A4" style={styles.page}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Psychological Mapping</Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Viewer Identity Trigger</Text>
          <Text style={styles.text}>{analysis.audiencePsychology?.viewerIdentity}</Text>
        </View>

        <View style={styles.grid}>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Attention Triggers</Text>
            <Text style={styles.text}>{analysis.audiencePsychology?.attentionManipulation}</Text>
          </View>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Status Signaling</Text>
            <Text style={styles.text}>{analysis.audiencePsychology?.fomoFactors}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Content DNA Structure</Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Storytelling Architecture</Text>
          <Text style={styles.text}><Text style={styles.bold}>{analysis.dna?.storytelling_pattern}:</Text> {analysis.dna?.framework_summary}</Text>
        </View>

        <View style={styles.grid}>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Hook Architecture</Text>
            <Text style={styles.text}>{analysis.dna?.hook_type}</Text>
          </View>
          <View style={[styles.card, styles.gridHalf]}>
            <Text style={styles.label}>Retention Mechanics</Text>
            <Text style={styles.text}>{analysis.dna?.retention_mechanisms?.join(', ')}</Text>
          </View>
        </View>
      </Page>

      {/* Production Blueprint / Script */}
      {script && (
        <Page size="A4" style={styles.page}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Production Blueprint</Text>
            <View style={styles.accentLine} />
          </View>

          <View style={[styles.card, { backgroundColor: '#fdf2f8' }]}>
            <Text style={[styles.label, { color: '#db2777' }]}>Strategic Objective</Text>
            <Text style={[styles.text, styles.bold]}>{script.title}</Text>
          </View>

          {script.scenes?.map((scene: any, i: number) => (
            <View key={i} style={styles.sceneItem}>
              <View style={styles.sceneHeader}>
                <Text style={[styles.label, { color: '#6366f1' }]}>Frame {i + 1} | {scene.timing}</Text>
                <Text style={styles.badge}>{scene.pacing}</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 15 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Visual Direction</Text>
                  <Text style={[styles.text, { fontSize: 9 }]}>{scene.visual}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Dialogue / Overlay</Text>
                  <Text style={[styles.text, { fontStyle: 'italic', fontSize: 9 }]}>"{scene.audio}"</Text>
                </View>
              </View>
            </View>
          ))}

          <View style={styles.grid}>
            <View style={[styles.card, styles.gridHalf]}>
              <Text style={styles.label}>Music & Atmosphere</Text>
              <Text style={styles.text}>{script.musicSuggestion}</Text>
            </View>
            <View style={[styles.card, styles.gridHalf]}>
              <Text style={styles.label}>Editing Hierarchy</Text>
              <Text style={styles.text}>{script.subtitleStyle}</Text>
            </View>
          </View>
          
          <View style={[styles.card, styles.blueCard]}>
            <Text style={styles.label}>Conversion Mechanic (CTA)</Text>
            <Text style={[styles.text, styles.bold]}>{script.cta}</Text>
          </View>
        </Page>
      )}

      {/* Execution Strategy */}
      <Page size="A4" style={styles.page}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>High-Efficiency Execution</Text>
          <View style={styles.accentLine} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>The Viral Formula</Text>
          <Text style={[styles.text, { fontSize: 11 }]}>{analysis.finalSummary?.recreationFormula}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Editing Protocols</Text>
          <Text style={styles.text}>{analysis.recreationStrategy?.editingStyle}</Text>
          <Text style={[styles.label, { marginTop: 10 }]}>Pacing Protocol</Text>
          <Text style={styles.text}>{analysis.recreationStrategy?.pacingGuidance}</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Team Collaboration Notes</Text>
          <View style={styles.accentLine} />
        </View>
        <View style={[styles.card, { height: 150 }]}>
           <Text style={styles.label}>INTERNAL STRATEGY NOTES</Text>
        </View>
        
        <View style={{ flexDirection: 'row', gap: 20, marginTop: 40 }}>
           <View style={{ flex: 1, borderTop: '0.5pt solid #e2e8f0', paddingTop: 10 }}>
              <Text style={styles.label}>Strategy Approval</Text>
           </View>
           <View style={{ flex: 1, borderTop: '0.5pt solid #e2e8f0', paddingTop: 10 }}>
              <Text style={styles.label}>Creative Director</Text>
           </View>
        </View>
      </Page>
    </Document>
  );
};

