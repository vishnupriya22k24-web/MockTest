import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

const destinations = [
  ['Learning Paths', 'LearningPaths', '🧭', '#E8E0FF'],
  ['Level Selection', 'LevelSelection', '⭐', '#FFF7D6'],
  ['Coding Playground', 'CodingPlayground', '💻', '#DCF4FC'],
  ['Progress', 'Progress', '📈', '#DCF7E9'],
  ['Achievements', 'Achievements', '🏆', '#FFF0E4'],
  ['Projects', 'Projects', '🚀', '#E5FBF8'],
  ['Gallery', 'Gallery', '🖼️', '#F2ECFF'],
];

export default function DashboardScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>LittleCoders</Text>
        <Text style={styles.title}>Ready to code?</Text>
        <Text style={styles.intro}>Choose your next coding adventure.</Text>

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
  brand: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 18,
  },
  title: { color: mobileTheme.colors.text.primary, fontSize: 36, fontWeight: '800' },
  intro: { color: mobileTheme.colors.text.secondary, marginTop: 6, marginBottom: 20 },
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
