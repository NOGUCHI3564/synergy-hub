import React from 'react';
import { StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { lessonsData } from '@/app/(tabs)/lessons'; // Importing the dummy data

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams();
  const lesson = lessonsData.find(l => l.id === id);

  if (!lesson) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Lesson not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>{lesson.title}</TheThemedText>
      <ThemedText style={styles.content}>{lesson.content}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 80,
  },
  title: {
    marginBottom: 20,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
});
