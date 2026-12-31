import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';

const destinations = [
  ['Start Coding', 'CodingPlayground', '💻', '#DCF4FC'],
  ['Learning Paths', 'LearningPaths', '🧭', '#E8E0FF'],
  ['My Progress', 'Progress', '📈', '#DCF7E9'],
  ['Achievements', 'Achievements', '🏆', '#FFF0E4'],
  ['My Projects', 'Projects', '🚀', '#E5FBF8'],
  ['Class Gallery', 'Gallery', '🖼️', '#F2ECFF'],
];

export default function DashboardScreen({ navigation }) {
  const { currentUser } = useAuth();
  const firstName = currentUser?.name?.trim().split(/\s+/)[0] || 'Coder';
  const initials = currentUser?.name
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
            <Text style={styles.brand}>LittleCoders</Text>
            <Text style={styles.title}>Hello, {firstName}! 👋</Text>
            <Text style={styles.intro}>Ready for today’s coding adventure?</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => navigation.navigate('Profile')}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{initials}</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('CodingPlayground')}
          style={({ pressed }) => [
            styles.challengeCard,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.challengeCopy}>
            <View style={styles.challengeLabel}>
              <Text style={styles.challengeLabelText}>DAILY CHALLENGE</Text>
            </View>
            <Text style={styles.challengeTitle}>Fix the robot’s path</Text>
            <Text style={styles.challengeText}>
              Use loops to help Robo reach the shiny star.
            </Text>
          </View>
          <View style={styles.robot}>
            <Text style={styles.robotFace}>•ᴗ•</Text>
            <Text style={styles.robotLight}>★</Text>
          </View>
        </Pressable>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🏁</Text>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Levels completed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>480</Text>
            <Text style={styles.statLabel}>Stars earned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={styles.statValue}>68%</Text>
            <Text style={styles.statLabel}>Learning progress</Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Learning progress</Text>
            <Text style={styles.progressValue}>68%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('LearningPaths')}
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.continueText}>Continue Learning</Text>
            <Text style={styles.continueArrow}>→</Text>
          </Pressable>
        </View>

        <View style={styles.robotMessage}>
          <View style={styles.smallRobot}>
            <Text style={styles.smallRobotText}>🤖</Text>
          </View>
          <View style={styles.motivationCopy}>
            <Text style={styles.motivationTitle}>Robo believes in you!</Text>
            <Text style={styles.motivationText}>
              One challenge at a time — you’ve got this, {firstName}!
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Explore your world</Text>

        <View style={styles.grid}>
          {destinations.map(([label, route, icon, background]) => (
            <Pressable
              key={route}
              accessibilityRole="button"
              onPress={() => navigation.navigate(route)}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: background },
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.icon}>{icon}</Text>
              <Text style={styles.cardTitle}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  content: { padding: 20, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  brand: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
  },
  intro: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  avatar: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    borderRadius: 27,
    backgroundColor: mobileTheme.colors.primary.pastel,
  },
  avatarText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 16,
    fontWeight: '800',
  },
  challengeCard: {
    minHeight: 154,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 24,
    backgroundColor: mobileTheme.colors.primary.main,
    padding: 18,
  },
  challengeCopy: {
    flex: 1,
    paddingRight: 12,
  },
  challengeLabel: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  challengeLabelText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  challengeTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 12,
  },
  challengeText: {
    color: '#F3F0FF',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 5,
  },
  robot: {
    width: 84,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 6,
    borderColor: '#625F78',
    borderRadius: 36,
    backgroundColor: '#FFFFFF',
  },
  robotFace: {
    color: '#625F78',
    fontSize: 22,
    fontWeight: '800',
  },
  robotLight: {
    position: 'absolute',
    right: -10,
    top: -10,
    color: '#5B3FD6',
    backgroundColor: mobileTheme.colors.accent.yellow,
    borderRadius: 999,
    fontSize: 18,
    paddingHorizontal: 7,
  },
  stats: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  statCard: {
    flex: 1,
    minHeight: 112,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
  },
  statIcon: { fontSize: 20 },
  statValue: {
    color: mobileTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 5,
  },
  statLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
    textAlign: 'center',
  },
  progressSection: {
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 14,
    padding: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressTitle: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
  },
  progressValue: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: '#EEEAF7',
    marginTop: 12,
  },
  progressFill: {
    width: '68%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: mobileTheme.colors.accent.turquoise,
  },
  continueButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 14,
  },
  continueText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  continueArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    marginLeft: 8,
  },
  robotMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: mobileTheme.colors.accent.yellow,
    marginTop: 14,
    padding: 14,
  },
  smallRobot: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  smallRobotText: { fontSize: 30 },
  motivationCopy: {
    flex: 1,
    marginLeft: 12,
  },
  motivationTitle: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
  },
  motivationText: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 13,
    marginTop: 3,
  },
  sectionTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 22,
    marginBottom: 12,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    width: '48%',
    minHeight: 118,
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 16,
  },
  pressed: { opacity: 0.82, transform: [{ scale: 0.98 }] },
  icon: { fontSize: 28 },
  cardTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: '800',
  },
});
