import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

const DUMMY_LESSONS = [
  { id: '1', title: 'Marketing 101 for Artists', content: 'This is the full text for Marketing 101...' },
  { id: '2', title: 'Understanding Accounting', content: 'This is the full text for Accounting...' },
  { id: '3', title: 'Fundraising for your Project', content: 'This is the full text for Fundraising...' },
  { id: '4', title: 'Contracts and Legal Basics', content: 'This is the full text for Contracts...' },
  { id: '5', title: 'Mastering Self-Promotion', content: 'This is the full text for Self-Promotion...' },
];

// This component will be moved to its own file later
export const lessonsData = DUMMY_LESSONS;

export default function LessonsScreen() {
  const renderItem = ({ item }: { item: typeof DUMMY_LESSONS[0] }) => (
    <Link href={`/lesson/${item.id}`} asChild>
      <TouchableOpacity style={styles.lessonItem}>
        <ThemedText type="subtitle">{item.title}</ThemedText>
      </TouchableOpacity>
    </Link>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Lessons</ThemedText>
      <FlatList
        data={DUMMY_LESSONS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
  },
  list: {
    width: '100%',
  },
  lessonItem: {
    backgroundColor: '#f0f0f0',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
  },
});
