import React from 'react';
import { StyleSheet, View } from 'react-native';
import { PickResult } from '../logic/picker';
import { COLORS } from '../constants/theme';
import CardSlot from './CardSlot';
import NeonText from './NeonText';

interface CardRevealProps {
  result: PickResult;
  visible: boolean;
}

const SOLO_WIDTH = 210;
const PAIR_WIDTH = 148;

export default function CardReveal({ result, visible }: CardRevealProps) {
  const { outcome, cardDefs } = result;
  const isSolo = cardDefs.length === 1;

  const partnerLabel =
    outcome.type === 'fixed-pair'
      ? 'PARTNER WITH'
      : outcome.type === 'partner-pair'
      ? 'CHARACTER\nSELECT'
      : null;

  const labelColor =
    outcome.type === 'fixed-pair'
      ? COLORS.neonPurple
      : COLORS.neonGreen;

  return (
    <View style={styles.container}>
      {partnerLabel && (
        <NeonText color={labelColor} fontSize={8} style={styles.partnerLabel}>
          {partnerLabel}
        </NeonText>
      )}

      <View style={styles.cardsRow}>
        {isSolo ? (
          <CardSlot
            card={cardDefs[0]}
            visible={visible}
            delay={0}
            width={SOLO_WIDTH}
          />
        ) : (
          <>
            <CardSlot
              card={cardDefs[0]}
              visible={visible}
              delay={0}
              width={PAIR_WIDTH}
            />
            <View style={styles.plusContainer}>
              <NeonText color={COLORS.neonYellow} fontSize={14}>
                +
              </NeonText>
            </View>
            <CardSlot
              card={cardDefs[1]}
              visible={visible}
              delay={200}
              width={PAIR_WIDTH}
            />
          </>
        )}
      </View>

      <View style={isSolo ? styles.namesRowSolo : styles.namesRowPair}>
        {isSolo ? (
          <NeonText
            color={cardDefs[0].accentColor ?? COLORS.textPrimary}
            fontSize={7}
            style={styles.soloName}
          >
            {cardDefs[0].name}
          </NeonText>
        ) : (
          <>
            <NeonText
              color={cardDefs[0].accentColor ?? COLORS.textPrimary}
              fontSize={7}
              style={styles.pairName}
            >
              {cardDefs[0].name}
            </NeonText>
            <View style={styles.nameSpacer} />
            <NeonText
              color={cardDefs[1].accentColor ?? COLORS.textPrimary}
              fontSize={7}
              style={styles.pairName}
            >
              {cardDefs[1].name}
            </NeonText>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
  },
  partnerLabel: {
    letterSpacing: 2,
    marginBottom: 2,
  },
  cardsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  plusContainer: {
    width: 24,
    alignItems: 'center',
  },
  namesRowSolo: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  namesRowPair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
  },
  nameSpacer: {
    width: 24,
  },
  soloName: {
    textAlign: 'center',
  },
  pairName: {
    textAlign: 'center',
    width: PAIR_WIDTH,
  },
});
