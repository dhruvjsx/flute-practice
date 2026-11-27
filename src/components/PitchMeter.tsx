import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { describeClosestNote } from '../theory/bansuriTheory';
import { FluteScaleId, PitchEvaluation } from '../types/practice';

interface PitchMeterProps {
  evaluation: PitchEvaluation;
  selectedScale: FluteScaleId;
  toleranceCents: number;
}

export const PitchMeter: React.FC<PitchMeterProps> = ({
  evaluation,
  selectedScale,
  toleranceCents,
}) => {
  const { detectedHz, targetHz, centsDiff, direction, isInTune } = evaluation;

  const clampedCents = centsDiff === null ? 0 : Math.max(-50, Math.min(50, centsDiff));
  const needlePercent = ((clampedCents + 50) / 100) * 100;
  const zoneWidthPercent = Math.min(90, (toleranceCents * 2 / 100) * 100);
  const zoneLeftPercent = (100 - zoneWidthPercent) / 2;

  const detectedInfo = detectedHz ? describeClosestNote(detectedHz, selectedScale) : null;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.metricBlock}>
          <Text style={styles.metricLabel}>Detected</Text>
          <Text style={styles.metricValue}>
            {detectedHz
              ? `${detectedInfo?.swaraEnglish} (${detectedInfo?.western}) · ${detectedHz.toFixed(1)} Hz`
              : 'Listening...'}
          </Text>
        </View>

        <View style={styles.statusBadgeContainer}>
          {direction === 'silent' && (
            <View style={[styles.badge, styles.badgeNeutral]}>
              <Text style={styles.badgeTextNeutral}>Blow / Play</Text>
            </View>
          )}
          {direction === 'in-tune' && (
            <View style={[styles.badge, styles.badgeGood]}>
              <Text style={styles.badgeTextLight}>In Tune ({centsDiff ?? 0}¢)</Text>
            </View>
          )}
          {direction === 'lower' && (
            <View style={[styles.badge, styles.badgeWarn]}>
              <Text style={styles.badgeTextLight}>Too Low ↑ ({centsDiff}¢)</Text>
            </View>
          )}
          {direction === 'higher' && (
            <View style={[styles.badge, styles.badgeWarn]}>
              <Text style={styles.badgeTextLight}>Too High ↓ (+{centsDiff}¢)</Text>
            </View>
          )}
        </View>

        <View style={[styles.metricBlock, { alignItems: 'flex-end' }]}>
          <Text style={styles.metricLabel}>Target</Text>
          <Text style={styles.metricValue}>
            {targetHz ? `${targetHz.toFixed(1)} Hz` : '—'}
          </Text>
        </View>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.greenZone,
            { left: `${zoneLeftPercent}%`, width: `${zoneWidthPercent}%` },
          ]}
        />
        <View style={styles.centerTick} />
        {detectedHz !== null && (
          <View
            style={[
              styles.needle,
              { left: `${needlePercent}%` },
              isInTune ? styles.needleGood : styles.needleOff,
            ]}
          />
        )}
      </View>

      <View style={styles.scaleLabels}>
        <Text style={[styles.sideLabel, direction === 'lower' && styles.sideLabelActive]}>
          ← Lower (-50¢)
        </Text>
        <Text style={styles.centerLabel}>0¢</Text>
        <Text style={[styles.sideLabel, direction === 'higher' && styles.sideLabelActive]}>
          Higher (+50¢) →
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  metricBlock: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  metricValue: {
    fontSize: 12,
    color: '#F8FAFC',
    fontWeight: '700',
    marginTop: 1,
  },
  statusBadgeContainer: {
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeNeutral: {
    backgroundColor: '#1E293B',
  },
  badgeGood: {
    backgroundColor: '#16A34A',
  },
  badgeWarn: {
    backgroundColor: '#EA580C',
  },
  badgeTextNeutral: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '700',
  },
  badgeTextLight: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  track: {
    height: 16,
    backgroundColor: '#1E293B',
    borderRadius: 8,
    position: 'relative',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  greenZone: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(34, 197, 94, 0.25)',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.5)',
  },
  centerTick: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#94A3B8',
    marginLeft: -1,
  },
  needle: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    marginLeft: -7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  needleGood: {
    backgroundColor: '#22C55E',
  },
  needleOff: {
    backgroundColor: '#F97316',
  },
  scaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sideLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
  },
  sideLabelActive: {
    color: '#FB923C',
  },
  centerLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '700',
  },
});
