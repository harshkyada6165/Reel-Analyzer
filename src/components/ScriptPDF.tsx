import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 50,
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '1pt solid #f1f5f9',
    paddingBottom: 15,
  },
  logo: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1e1b4b',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 10,
    color: '#64748b',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e1b4b',
    marginTop: 20,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
    border: '0.5pt solid #e2e8f0',
  },
  highlightCard: {
    backgroundColor: '#eff6ff',
    borderLeft: '3pt solid #3b82f6',
  },
  text: {
    fontSize: 10,
    color: '#334155',
    lineHeight: 1.6,
  },
  bold: {
    fontWeight: 'bold',
  },
  label: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 4,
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
  timing: {
    fontSize: 8,
    color: '#4f46e5',
    fontWeight: 'bold',
  },
  badge: {
    fontSize: 8,
    backgroundColor: '#e0e7ff',
    color: '#4338ca',
    padding: '2 6',
    borderRadius: 4,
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
    paddingTop: 10,
  }
});

export const ScriptPDF = ({ script }: { script: any }) => (
  <Document title={script.title}>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.logo}>Neural Vault Production Blueprint</Text>
      </View>

      <Text style={styles.title}>{script.title}</Text>
      <Text style={styles.subtitle}>Viral High-Performance Script Engine v2.0</Text>

      <View style={[styles.card, styles.highlightCard]}>
        <Text style={styles.label}>HOOK (0-3s)</Text>
        <Text style={[styles.text, styles.bold]}>"{script.hook}"</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>VISUAL SCROLL-STOPPER</Text>
        <Text style={styles.text}>{script.scrollStopper}</Text>
      </View>

      <Text style={styles.sectionTitle}>SCENE-BY-SCENE BREAKDOWN</Text>
      {script.scenes.map((scene: any, i: number) => (
        <View key={i} style={styles.sceneItem}>
          <View style={styles.sceneHeader}>
            <Text style={styles.timing}>SEGMENT {i + 1} | {scene.timing}</Text>
            <Text style={styles.badge}>{scene.pacing} PACING</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>VISUAL DIRECTION</Text>
              <Text style={styles.text}>{scene.visual}</Text>
              {scene.cameraDirection && (
                <Text style={[styles.text, { fontSize: 8, marginTop: 5, color: '#64748b' }]}>
                  CAMERA: {scene.cameraDirection.movement} ({scene.cameraDirection.angle})
                </Text>
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>AUDIO / NARRATION</Text>
              <Text style={[styles.text, { fontStyle: 'italic' }]}>"{scene.audio}"</Text>
            </View>
          </View>
        </View>
      ))}

      <View style={{ marginTop: 20 }}>
        <View style={styles.card}>
          <Text style={styles.label}>PRIMARY CALL TO ACTION (CTA)</Text>
          <Text style={[styles.text, styles.bold]}>{script.cta}</Text>
        </View>
      </View>

      <Text style={styles.footer}>© 2026 AI Content Studio | CONFIDENTIAL PRODUCTION DOCUMENT</Text>
    </Page>

    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>STRATEGIC METADATA</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>STRATEGY REASONING</Text>
        <Text style={styles.text}>{script.strategyReasoning}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>CAPTION (OPTIMIZED)</Text>
        <Text style={styles.text}>{script.caption}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>THUMBNAIL TEXT</Text>
        <Text style={styles.text}>{script.thumbnailText}</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        <View style={[styles.card, { flex: 1 }]}>
          <Text style={styles.label}>MUSIC SUGGESTION</Text>
          <Text style={styles.text}>{script.musicSuggestion}</Text>
        </View>
        <View style={[styles.card, { flex: 1 }]}>
          <Text style={styles.label}>SUBTITLE STYLE</Text>
          <Text style={styles.text}>{script.subtitleStyle}</Text>
        </View>
      </View>

      <Text style={styles.footer}>© 2026 AI Content Studio | STRATEGIC ASSETS PAGE</Text>
    </Page>
  </Document>
);
