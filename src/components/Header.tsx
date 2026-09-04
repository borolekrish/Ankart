import React from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function Header(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.logoRow}>
          <Text style={styles.brandTitle}>Ankart</Text>
          <Ionicons name="sparkles" size={18} color={COLORS.primary} style={styles.sparkleIcon} />
        </View>
        <TouchableOpacity style={styles.avatarWrap} activeOpacity={0.8}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80' }}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
        <TextInput
          placeholder="Search handmade clips, bows, earrings..."
          placeholderTextColor={COLORS.textSecondary}
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: COLORS.surface,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sparkleIcon: {
    marginLeft: 4,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  avatarWrap: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.accent,
    padding: 1,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 8,
  },
  input: {
    marginLeft: 8,
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
});