import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import { getLevelProgress, getPathProgress } from '../utils/levelProgress';
import { loadAchievements } from '../utils/achievements';

export default function ProfileScreen({ navigation }) {
  const { currentUser } = useAuth();
  const [progress, setProgress] = useState({});
  const [badges, setBadges] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const load = async () => {
        if (!currentUser?.id) {
          return;
        }
        const [savedProgress, achievement] = await Promise.all([
          getLevelProgress(currentUser.id),
          loadAchievements(currentUser.id),
        ]);
        if (active) {
          setProgress(savedProgress);
          setBadges(achievement.unlockedIds);
        }
      };
      load();
      return () => {
        active = false;
      };
    }, [currentUser?.id]),
  );

  const pathCounts = [
    getPathProgress(progress, 'coding-basics', 5).completed,
    getPathProgress(progress, 'loops', 5).completed,
    getPathProgress(progress, 'conditions', 5).completed,
    getPathProgress(progress, 'functions', 5).completed,
  ];
  const completedLevels = pathCounts.reduce(
    (total, count) => total + count,
    0,
  );
  const totalStars = Object.values(progress).reduce(
    (total, level) => total + (level.completed ? level.stars || 0 : 0),
    0,
  );
  const initials =
    currentUser?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || 'LC';

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>STUDENT PROFILE</Text>
            <Text style={styles.title}>{currentUser?.name || 'Little Coder'}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        </View>

        <View style={styles.identityCard}>
          <Text style={styles.username}>@{currentUser?.username || 'coder'}</Text>
          <Text style={styles.age}>Age {currentUser?.age || '—'} • LittleCoder</Text>
        </View>

        <View style={styles.stats}>
          <View style={[styles.statCard, { backgroundColor: '#FFF7D6' }]}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>{totalStars}</Text>
            <Text style={styles.statLabel}>Total stars</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E5FBF8' }]}>
            <Text style={styles.statIcon}>🏁</Text>
            <Text style={styles.statValue}>{completedLevels}</Text>
            <Text style={styles.statLabel}>Levels completed</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E8E0FF' }]}>
            <Text style={styles.statIcon}>🏅</Text>
            <Text style={styles.statValue}>{badges.length}</Text>
            <Text style={styles.statLabel}>Earned badges</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {badges.length ? (
            <View style={styles.badgeRow}>
              {badges.map((badgeId) => (
                <View key={badgeId} style={styles.badge}>
                  <Text style={styles.badgeIcon}>🏅</Text>
                  <Text style={styles.badgeText}>{badgeId}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                Complete a level to start earning badges.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  content: { padding: 20, paddingBottom: 36 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 30,
    fontWeight: '800',
  },
  avatar: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#FFFFFF',
    borderRadius: 38,
    backgroundColor: mobileTheme.colors.primary.pastel,
  },
  avatarText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 24,
    fontWeight: '800',
  },
  identityCard: {
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    padding: 16,
  },
  username: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  age: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    minHeight: 112,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  statIcon: { fontSize: 20 },
  statValue: {
    color: mobileTheme.colors.text.primary,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
  },
  statLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
    textAlign: 'center',
  },
  section: { marginTop: 18 },
  sectionTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  badge: {
    width: '31%',
    minHeight: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFF7D6',
  },
  badgeIcon: { fontSize: 24 },
  badgeText: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 9,
    marginTop: 4,
    textAlign: 'center',
  },
  emptyCard: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 16,
  },
  emptyText: {
    color: mobileTheme.colors.text.secondary,
    textAlign: 'center',
  },
});
