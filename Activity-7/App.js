
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';

import { saveNotes, loadNotes } from './StorageService';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // READ: Load saved notes when the app opens
  useEffect(() => {
    const getSavedNotes = async () => {
      try {
        const savedNotes = await loadNotes();
        setNotes(savedNotes);
      } catch (error) {
        Alert.alert('Error', 'Unable to load saved notes.');
      } finally {
        setLoading(false);
      }
    };

    getSavedNotes();
  }, []);

  // CREATE and UPDATE: Save a new or edited note
  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Missing Information', 'Please enter a title and note.');
      return;
    }

    const updatedNotes = editingId
      ? notes.map((note) =>
          note.id === editingId
            ? { ...note, title: title.trim(), content: content.trim() }
            : note
        )
      : [
          ...notes,
          {
            id: Date.now().toString(),
            title: title.trim(),
            content: content.trim()
          }
        ];

    try {
      setSaving(true);

      await saveNotes(updatedNotes);
      setNotes(updatedNotes);

      setTitle('');
      setContent('');
      setEditingId(null);
    } catch (error) {
      Alert.alert('Error', 'Unable to save your note.');
    } finally {
      setSaving(false);
    }
  };

  // UPDATE: Load an existing note into the input fields
  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
  };

  // DELETE: Remove a note from storage
  const handleDelete = async (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    try {
      setSaving(true);

      await saveNotes(updatedNotes);
      setNotes(updatedNotes);
    } catch (error) {
      Alert.alert('Error', 'Unable to delete the note.');
    } finally {
      setSaving(false);
    }
  };

  // Show loading while retrieving saved notes
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Notes</Text>
      <Text style={styles.subtitle}>
        Keep your thoughts in one place.
      </Text>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.titleInput}
          placeholder="Note title"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.contentInput}
          placeholder="Write your note here..."
          value={content}
          onChangeText={setContent}
          multiline
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.buttonText}>
            {saving
              ? 'Saving...'
              : editingId
              ? 'Update Note'
              : 'Add Note'}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity
            onPress={() => {
              setTitle('');
              setContent('');
              setEditingId(null);
            }}
          >
            <Text style={styles.cancelText}>Cancel Editing</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionTitle}>
        Saved Notes ({notes.length})
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No notes yet. Add your first note!
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>
              {item.title}
            </Text>

            <Text style={styles.noteContent}>
              {item.content}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => handleEdit(item)}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                disabled={saving}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 20,
    paddingTop: 55
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263746'
  },
  subtitle: {
    color: '#778899',
    marginTop: 6,
    marginBottom: 20
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 13,
    marginBottom: 20,
    elevation: 2
  },
  titleInput: {
    fontSize: 17,
    fontWeight: 'bold',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB'
  },
  contentInput: {
    fontSize: 14,
    padding: 10,
    minHeight: 80,
    textAlignVertical: 'top'
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  cancelText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 12
  },
  list: {
    paddingBottom: 20
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263746'
  },
  noteContent: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 7,
    lineHeight: 21
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
    marginTop: 15
  },
  editText: {
    color: '#3B82F6',
    fontWeight: 'bold'
  },
  deleteText: {
    color: '#EF4444',
    fontWeight: 'bold'
  },
  emptyText: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 25
  },
  loadingText: {
    marginTop: 10,
    color: '#64748B'
  }
});
