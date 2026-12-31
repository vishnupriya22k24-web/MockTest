import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import {
  badgeDefinitions,
  loadAchievements,
} from '../utils/achievements';

export default function AchievementsScreen({ navigation }) {
  const { currentUser } = useAuth();
  const [unlockedIds, setUnlockedIds] = useState([]);
  const [celebration, setCelebration] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const load = async () => {
        if (!currentUser?.id) {
          if (active) setUnlockedIds([]);
          return;
        }
        const result = await loadAchievements(currentUser.id);
        if (!active) {
          return;
        }
        setUnlockedIds(result.unlockedIds);
        if (result.newlyUnlockedIds.length) {
          const badge = badgeDefinitions.find(
            (item) => item.id === result.newlyUnlockedIds[0],
          );
          setCelebration(badge || null);
        }
      };

      load();
      return () => {
        active = false;
      };
    }, [currentUser?.id]),
  );

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.subtitle}>
          {unlockedIds.length} of {badgeDefinitions.length} badges earned
        </Text>

        <View style={styles.summary}>
          <View style={styles.summaryIcon}>
            <Text style={styles.summaryIconText}>🏆</Text>
          </View>
          <View style={styles.summaryCopy}>
            <Text style={styles.summaryLabel}>Badge collection</Text>
            <Text style={styles.summaryValue}>
              {unlockedIds.length === badgeDefinitions.length
                ? 'Collection complete!'
                : 'Keep coding to unlock more'}
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          {badgeDefinitions.map((badge) => {
            const unlocked = unlockedIds.includes(badge.id);
            return (
              <View
                key={badge.id}
                style={[
                  styles.badgeCard,
                  unlocked ? styles.badgeUnlocked : styles.badgeLocked,
                ]}
              >
                <View
                  style={[
                    styles.badgeIcon,
                    !unlocked && styles.badgeIconLocked,
                  ]}
                >
                  <Text style={styles.badgeIconText}>
                    {unlocked ? badge.icon : '🔒'}
                  </Text>
                </View>
                <Text style={styles.badgeTitle}>{badge.title}</Text>
                <Text style={styles.badgeDescription}>
                  {badge.description}
                </Text>
                <View
                  style={[
                    styles.status,
                    unlocked ? styles.statusUnlocked : styles.statusLocked,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      unlocked
                        ? styles.statusTextUnlocked
                        : styles.statusTextLocked,
                    ]}
                  >
                    {unlocked ? 'Earned' : badge.requirement}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <Modal
        transparent
        visible={Boolean(celebration)}
        animationType="fade"
        onRequestClose={() => setCelebration(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.confetti}>✨ 🎉 ✨</Text>
            <Text style={styles.modalIcon}>{celebration?.icon}</Text>
            <Text style={styles.modalTitle}>New badge earned!</Text>
            <Text style={styles.modalBadge}>{celebration?.title}</Text>
            <Text style={styles.modalText}>
              {celebration?.description}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setCelebration(null)}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Awesome!</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: mobileTheme.colors.background.primary,
  },
  content: {
    padding: 20,
    paddingBottom: 36,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  backText: {
    color: mobileTheme.colors.text.secondary,
    fontWeight: '800',
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#FFF7D6',
    marginTop: 16,
    padding: 14,
  },
  summaryIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  summaryIconText: {
    fontSize: 28,
  },
  summaryCopy: {
    flex: 1,
    marginLeft: 12,
  },
  summaryLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
  },
  summaryValue: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
    marginTop: 3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 14,
  },
  badgeCard: {
    width: '48%',
    minHeight: 208,
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  badgeUnlocked: {
    borderWidth: 2,
    borderColor: '#FFD166',
  },
  badgeLocked: {
    opacity: 0.68,
  },
  badgeIcon: {
    width: 74,
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 37,
    backgroundColor: '#FFF7D6',
  },
  badgeIconLocked: {
    backgroundColor: '#F0EEF5',
  },
  badgeIconText: {
    fontSize: 34,
  },
  badgeTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 10,
    textAlign: 'center',
  },
  badgeDescription: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  status: {
    borderRadius: 999,
    marginTop: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusUnlocked: {
    backgroundColor: '#DCF7E9',
  },
  statusLocked: {
    backgroundColor: '#F0EEF5',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  statusTextUnlocked: {
    color: mobileTheme.colors.success.dark,
  },
  statusTextLocked: {
    color: mobileTheme.colors.text.muted,
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(45,40,80,0.45)',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 390,
    alignItems: 'center',
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  confetti: {
    fontSize: 20,
  },
  modalIcon: {
    fontSize: 72,
    marginVertical: 8,
  },
  modalTitle: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  modalBadge: {
    color: mobileTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 4,
  },
  modalText: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 6,
    textAlign: 'center',
  },
  modalButton: {
    width: '100%',
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 16,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
