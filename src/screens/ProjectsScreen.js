import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import {
  createProject,
  loadClassGallery,
  loadStudentProjects,
  saveClassGallery,
  saveStudentProjects,
} from '../utils/projectStore';

const concepts = [
  'Sequencing',
  'Loops',
  'Conditions',
  'Functions',
];

export default function ProjectsScreen({ navigation }) {
  const { currentUser } = useAuth();
  const [projects, setProjects] = useState([]);
  const [editor, setEditor] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [concept, setConcept] = useState(concepts[0]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const load = async () => {
        const saved = await loadStudentProjects(currentUser?.id);
        if (active) setProjects(saved);
      };
      load();
      return () => {
        active = false;
      };
    }, [currentUser?.id]),
  );

  const persist = async (nextProjects) => {
    setProjects(nextProjects);
    await saveStudentProjects(currentUser.id, nextProjects);
  };

  const openCreate = () => {
    setEditor(null);
    setEditorOpen(true);
    setTitle('');
    setDescription('');
    setConcept(concepts[0]);
  };

  const openEdit = (project) => {
    setEditor(project);
    setEditorOpen(true);
    setTitle(project.title);
    setDescription(project.description);
    setConcept(project.concept);
  };

  const saveProject = async () => {
    if (!title.trim()) {
      Alert.alert('Project name needed', 'Give your project a title.');
      return;
    }

    if (editor) {
      const nextProjects = projects.map((project) =>
        project.id === editor.id
          ? {
              ...project,
              title: title.trim(),
              description: description.trim(),
              concept,
              updatedAt: new Date().toISOString(),
            }
          : project,
      );
      await persist(nextProjects);
    } else {
      const project = createProject({
        title,
        description,
        concept,
        blocks: [],
      });
      await persist([project, ...projects]);
    }

    setEditorOpen(false);
    setEditor(null);
  };

  const deleteProject = (project) => {
    Alert.alert(
      'Delete project?',
      `Remove "${project.title}" from My Projects?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () =>
            persist(projects.filter((item) => item.id !== project.id)),
        },
      ],
    );
  };

  const publishProject = async (project) => {
    const gallery = await loadClassGallery();
    const existingIndex = gallery.findIndex(
      (item) => item.projectId === project.id,
    );
    const published = {
      id: existingIndex >= 0 ? gallery[existingIndex].id : `${Date.now()}-${project.id}`,
      projectId: project.id,
      ownerId: currentUser.id,
      username: currentUser.username,
      title: project.title,
      description: project.description,
      concept: project.concept,
      blocks: project.blocks,
      likes: existingIndex >= 0 ? gallery[existingIndex].likes || [] : [],
      publishedAt: new Date().toISOString(),
    };
    const nextGallery =
      existingIndex >= 0
        ? gallery.map((item, index) =>
            index === existingIndex ? published : item,
          )
        : [published, ...gallery];
    await saveClassGallery(nextGallery);

    await persist(
      projects.map((item) =>
        item.id === project.id
          ? { ...item, published: true, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
    Alert.alert('Published!', 'Your project is visible in the Class Gallery.');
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
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Projects</Text>
            <Text style={styles.subtitle}>Build, save and replay your ideas.</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={openCreate}
            style={styles.createButton}
          >
            <Text style={styles.createText}>＋ Create</Text>
          </Pressable>
        </View>

        {projects.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🚀</Text>
            <Text style={styles.emptyTitle}>Start your first project</Text>
            <Text style={styles.emptyText}>
              Save a coding idea and continue it whenever you are ready.
            </Text>
          </View>
        ) : (
          projects.map((project) => (
            <View key={project.id} style={styles.projectCard}>
              <View style={styles.projectPreview}>
                <Text style={styles.previewIcon}>🧩</Text>
              </View>
              <View style={styles.projectCopy}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectDescription} numberOfLines={2}>
                  {project.description || 'No description yet.'}
                </Text>
                <View style={styles.conceptChip}>
                  <Text style={styles.conceptText}>{project.concept}</Text>
                </View>
                <View style={styles.projectActions}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      navigation.navigate('CodingPlayground', {
                        projectId: project.id,
                        projectTitle: project.title,
                        puzzleId: 'coding-basics-1',
                      })
                    }
                    style={styles.actionPrimary}
                  >
                    <Text style={styles.actionPrimaryText}>Continue</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => openEdit(project)}
                    style={styles.actionSecondary}
                  >
                    <Text style={styles.actionSecondaryText}>Edit</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => publishProject(project)}
                    style={styles.actionSecondary}
                  >
                    <Text style={styles.actionSecondaryText}>
                      {project.published ? 'Update' : 'Publish'}
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => deleteProject(project)}
                    style={styles.deleteAction}
                  >
                    <Text style={styles.deleteText}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <Modal
        transparent
        visible={editorOpen}
        animationType="fade"
        onRequestClose={() => {
          setEditorOpen(false);
          setEditor(null);
        }}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editor ? 'Edit project' : 'Create project'}
            </Text>
            <Text style={styles.fieldLabel}>Project name</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="My coding adventure"
              style={styles.input}
            />
            <Text style={styles.fieldLabel}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="What does your project do?"
              multiline
              style={[styles.input, styles.textArea]}
            />
            <Text style={styles.fieldLabel}>Programming concept</Text>
            <View style={styles.conceptOptions}>
              {concepts.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setConcept(item)}
                  style={[
                    styles.conceptOption,
                    concept === item && styles.conceptOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.conceptOptionText,
                      concept === item && styles.conceptOptionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={saveProject}
              style={styles.saveButton}
            >
              <Text style={styles.saveText}>Save Project</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setEditorOpen(false);
                setEditor(null);
              }}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  createButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: mobileTheme.colors.primary.main,
    paddingHorizontal: 12,
  },
  createText: { color: '#FFFFFF', fontWeight: '800' },
  emptyCard: {
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    marginTop: 18,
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
  projectCard: {
    flexDirection: 'row',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    padding: 12,
  },
  projectPreview: {
    width: 84,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#E5FBF8',
  },
  previewIcon: { fontSize: 34 },
  projectCopy: { flex: 1, marginLeft: 12 },
  projectTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 17,
    fontWeight: '800',
  },
  projectDescription: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    marginTop: 3,
  },
  conceptChip: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: '#E8E0FF',
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  conceptText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 10,
    fontWeight: '800',
  },
  projectActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  actionPrimary: {
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: mobileTheme.colors.primary.main,
    paddingHorizontal: 9,
  },
  actionPrimaryText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  actionSecondary: {
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#F2ECFF',
    paddingHorizontal: 8,
  },
  actionSecondaryText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 11,
    fontWeight: '800',
  },
  deleteAction: {
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FFE3E2',
    paddingHorizontal: 8,
  },
  deleteText: {
    color: mobileTheme.colors.error.dark,
    fontSize: 11,
    fontWeight: '800',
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
    maxWidth: 470,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  modalTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: '800',
  },
  fieldLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 12,
  },
  input: {
    minHeight: 48,
    borderWidth: 2,
    borderColor: '#E8E0FF',
    borderRadius: 12,
    color: mobileTheme.colors.text.primary,
    marginTop: 6,
    paddingHorizontal: 12,
  },
  textArea: {
    minHeight: 82,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  conceptOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  conceptOption: {
    borderRadius: 999,
    backgroundColor: '#F2ECFF',
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  conceptOptionSelected: {
    backgroundColor: mobileTheme.colors.primary.main,
  },
  conceptOptionText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 11,
    fontWeight: '800',
  },
  conceptOptionTextSelected: {
    color: '#FFFFFF',
  },
  saveButton: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 16,
  },
  saveText: { color: '#FFFFFF', fontWeight: '800' },
  cancelButton: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: mobileTheme.colors.text.secondary,
    fontWeight: '800',
  },
});
