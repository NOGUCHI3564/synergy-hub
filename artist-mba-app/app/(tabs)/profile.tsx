import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Image } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

// In a real app, these would be image URLs or require() paths
const AVATAR_OPTIONS = [
  '#FF5733', // Red-Orange
  '#33FF57', // Green
  '#3357FF', // Blue
  '#F1C40F', // Yellow
  '#8E44AD', // Purple
];

export default function ProfileScreen() {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0]);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Profile</ThemedText>

      <View style={[styles.avatarPreview, { backgroundColor: selectedAvatar }]} >
        {/* This View is our placeholder for the pixel art avatar */}
      </View>
      <ThemedText style={styles.avatarLabel}>Your Avatar</ThemedText>

      <ThemedView style={styles.separator} />

      <ThemedText type="subtitle" style={styles.chooserTitle}>Choose your avatar</ThemedText>
      <View style={styles.avatarOptionsContainer}>
        {AVATAR_OPTIONS.map((avatarColor) => (
          <TouchableOpacity
            key={avatarColor}
            style={[
              styles.avatarOption,
              { backgroundColor: avatarColor },
              selectedAvatar === avatarColor && styles.selectedAvatarOption,
            ]}
            onPress={() => setSelectedAvatar(avatarColor)}
          />
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
  },
  title: {
    marginBottom: 20,
  },
  avatarPreview: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#ccc',
    marginBottom: 10,
  },
  avatarLabel: {
    fontSize: 16,
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
    backgroundColor: '#eee'
  },
  chooserTitle: {
    marginBottom: 20,
  },
  avatarOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  avatarOption: {
    width: 60,
    height: 60,
    borderRadius: 30,
    margin: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedAvatarOption: {
    borderColor: '#007AFF', // A highlight color for the selected option
  },
});
