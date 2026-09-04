import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, Category } from '../constants/theme';

interface CategoryGridProps {
  onSelectCategory: (categoryName: string) => void;
}

const CATEGORIES: Category[] = [
  { id: '1', title: 'Bows', icon: 'bow-tie' },
  { id: '2', title: 'Earrings', icon: 'earring' },
  { id: '3', title: 'Headbands', icon: 'crown-outline' },
  { id: '4', title: 'Custom Kits', icon: 'scissors-cutting' },
  { id: '5', title: 'Gift Packs', icon: 'gift-outline' },
];

export default function CategoryGrid({ onSelectCategory }: CategoryGridProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Categories</Text>
      <View style={styles.grid}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.pill}
            onPress={() => onSelectCategory(item.title)}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name={item.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                size={22}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.label}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 14,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pill: {
    alignItems: 'center',
    width: 64,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
});