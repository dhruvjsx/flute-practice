import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SWARA_MAP } from '../theory/bansuriTheory';
import { HoleState, SwaraId } from '../types/practice';

interface BansuriDiagramProps {
  swara: SwaraId;
  leftHanded?: boolean;
  compact?: boolean;
}

function HoleCircle({ state, index }: { state: HoleState; index: number }) {
  return (
    <View style={styles.holeWrapper}>
      <View
        style={[
          styles.holeOuter,
          state === 'closed' && styles.holeClosed,
          state === 'open' && styles.holeOpen,
          state === 'half' && styles.holeHalf,
        ]}
      >
        {state === 'half' && <View style={styles.holeHalfFill} />}
      </View>
      <Text style={styles.holeIndex}>{index + 1}</Text>
    </View>
  );
}

export const BansuriDiagram: React.FC<BansuriDiagramProps> = ({
  swara,
  leftHanded = false,
  compact = false,
}) => {
  const def = SWARA_MAP[swara];
  const holes = leftHanded ? [...def.holes].reverse() : def.holes;

  const blowHole = (
    <View style={styles.blowHoleWrapper}>
      <View style={styles.blowHole} />
      <Text style={styles.blowLabel}>Blow</Text>
    </View>
  );

  const fingerHoles = (
    <View style={styles.holesRow}>
      {holes.map((state, idx) => (
        <HoleCircle
          key={idx}
          state={state}
          index={leftHanded ? 5 - idx : idx}
        />
      ))}
    </View>
  );

  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Bansuri Fingering ({leftHanded ? 'Left-Hand' : 'Right-Hand'})</Text>
        <Text style={styles.hint}>{def.breathHint}</Text>
      </View>

      <View style={styles.bambooBody}>
        <View style={styles.threadBand} />
        {leftHanded ? (
          <>
            {fingerHoles}
            <View style={styles.threadBandThin} />
            {blowHole}
          </>
        ) : (
          <>
            {blowHole}
            <View style={styles.threadBandThin} />
            {fingerHoles}
          </>
        )}
        <View style={styles.threadBand} />
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.holeClosed]} />
          <Text style={styles.legendText}>Closed</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.holeHalf]}>
            <View style={styles.legendHalfFill} />
          </View>
          <Text style={styles.legendText}>Half</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.holeOpen]} />
          <Text style={styles.legendText}>Open</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBEB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  containerCompact: {
    paddingVertical: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
  },
  hint: {
    fontSize: 11,
    fontWeight: '600',
    color: '#92400E',
  },
  bambooBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E7B96F',
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#B45309',
  },
  threadBand: {
    width: 6,
    height: 36,
    borderRadius: 3,
    backgroundColor: '#B91C1C',
  },
  threadBandThin: {
    width: 4,
    height: 32,
    borderRadius: 2,
    backgroundColor: '#D97706',
    marginHorizontal: 6,
  },
  blowHoleWrapper: {
    alignItems: 'center',
  },
  blowHole: {
    width: 18,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#451A03',
    borderWidth: 1.5,
    borderColor: '#78350F',
  },
  blowLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#451A03',
    marginTop: 2,
  },
  holesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    justifyContent: 'space-evenly',
  },
  holeWrapper: {
    alignItems: 'center',
  },
  holeOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#451A03',
    overflow: 'hidden',
    position: 'relative',
  },
  holeClosed: {
    backgroundColor: '#1E293B',
  },
  holeOpen: {
    backgroundColor: '#FEF3C7',
  },
  holeHalf: {
    backgroundColor: '#FEF3C7',
  },
  holeHalfFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '50%',
    backgroundColor: '#1E293B',
  },
  holeIndex: {
    fontSize: 9,
    fontWeight: '700',
    color: '#451A03',
    marginTop: 2,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 14,
    marginTop: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#451A03',
    overflow: 'hidden',
  },
  legendHalfFill: {
    width: '50%',
    height: '100%',
    backgroundColor: '#1E293B',
  },
  legendText: {
    fontSize: 10,
    color: '#78350F',
    fontWeight: '600',
  },
});
