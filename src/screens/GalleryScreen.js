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
  loadClassGallery,
  saveClassGallery,
} from '../utils/projectStore';

const filters = ['All', 'Sequencing', 'Loops', 'Conditions', 'Functions'];

export default function GalleryScreen({ navigation }) {
  const { currentUser } = useAuth();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const load = async () => {
        const gallery = await loadClassGallery();
        if (active) setProjects(gallery);
      };
      load();
      return () => {
        active = false;
      };
    }, []),
  );

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.concept === filter);

  const toggleLike = async (project) => {
    const liked = (project.likes || []).includes(currentUser?.id);
    const nextProjects = projects.map((item) =>
      item.id === project.id
        ? {
            ...item,
            likes: liked
              ? (item.likes || []).filter((id) => id !== currentUser.id)
              : [...(item.likes || []), currentUser.id],
          }
        : item,
    );
    setProjects(nextProjects);
    await saveClassGallery(nextProjects);
  };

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

        <Text style={styles.title}>Class Gallery</Text>
        <Text style={styles.subtitle}>
          Explore safe, creative projects from young coders.
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {filters.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => setFilter(item)}
              style={[
                styles.filter,
                filter === item && styles.filterSelected,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item && styles.filterTextSelected,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {visibleProjects.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🖼️</Text>
            <Text style={styles.emptyTitle}>No projects here yet</Text>
            <Text style={styles.emptyText}>
              Publish a project to share it with the class.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {visibleProjects.map((project) => {
              const liked = (project.likes || []).includes(currentUser?.id);
              return (
                <View key={project.id} style={styles.projectCard}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setSelected(project)}
                    style={styles.preview}
                  >
                    <Text style={styles.previewIcon}>🧩</Text>
                    <Text style={styles.previewBlocks}>
                      {(project.blocks || []).length} blocks
                    </Text>
                  </Pressable>
                  <View style={styles.cardCopy}>
                    <Text style={styles.username}>@{project.username}</Text>
                    <Text style={styles.projectTitle} numberOfLines={1}>
                      {project.title}
                    </Text>
                    <Text style={styles.projectDescription} numberOfLines={2}>
                      {project.description || 'A creative coding project.'}
                    </Text>
                    <View style={styles.cardFooter}>
                      <View style={styles.conceptChip}>
                        <Text style={styles.conceptText}>
                          {project.concept}
                        </Text>
                      </View>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={
                          liked ? 'Unlike project' : 'Like project'
                        }
                        onPress={() => toggleLike(project)}
                        style={styles.likeButton}
                      >
                        <Text
                          style={[
                            styles.likeText,
                            liked && styles.likeTextActive,
                          ]}
                        >
                          {liked ? '♥' : '♡'} {(project.likes || []).length}
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Modal
        transparent
        visible={Boolean(selected)}
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalPreview}>
              <Text style={styles.modalPreviewIcon}>🧩</Text>
            </View>
            <Text style={styles.modalUsername}>
              @{selected?.username}
            </Text>
            <Text style={styles.modalTitle}>{selected?.title}</Text>
            <Text style={styles.modalDescription}>
              {selected?.description || 'A creative coding project.'}
            </Text>
            <View style={styles.modalConcept}>
              <Text style={styles.modalConceptText}>
                {selected?.concept}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelected(null)}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  content: { padding: 20, paddingBottom: 36 },
  backButton: { alignSelf: 'flex-start', marginBottom: 12 },
  backText: { color: mobileTheme.colors.text.secondary, fontWeight: '800' },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  filters: {
    gap: 8,
    paddingVertical: 14,
  },
  filter: {
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E8E0FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterSelected: {
    backgroundColor: mobileTheme.colors.primary.main,
    borderColor: mobileTheme.colors.primary.main,
  },
  filterText: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '800',
  },
  filterTextSelected: {
    color: '#FFFFFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  projectCard: {
    width: '48%',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  preview: {
    height: 118,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5FBF8',
  },
  previewIcon: { fontSize: 42 },
  previewBlocks: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.88)',
    color: mobileTheme.colors.text.secondary,
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  cardCopy: {
    padding: 11,
  },
  username: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 11,
    fontWeight: '800',
  },
  projectTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 3,
  },
  projectDescription: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  conceptChip: {
    borderRadius: 999,
    backgroundColor: '#F2ECFF',
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  conceptText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 9,
    fontWeight: '800',
  },
  likeButton: {
    minWidth: 42,
    alignItems: 'center',
  },
  likeText: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '800',
  },
  likeTextActive: {
    color: '#EF6461',
  },
  emptyCard: {
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    padding: 30,
  },
  emptyIcon: { fontSize: 54 },
  emptyTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 8,
  },
  emptyText: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 5,
    textAlign: 'center',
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
    maxWidth: 420,
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  modalPreview: {
    width: '100%',
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#E5FBF8',
  },
  modalPreviewIcon: { fontSize: 58 },
  modalUsername: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 12,
  },
  modalTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 3,
  },
  modalDescription: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 6,
    textAlign: 'center',
  },
  modalConcept: {
    borderRadius: 999,
    backgroundColor: '#F2ECFF',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  modalConceptText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 11,
    fontWeight: '800',
  },
  closeButton: {
    width: '100%',
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 14,
  },
  closeText: { color: '#FFFFFF', fontWeight: '800' },
});
