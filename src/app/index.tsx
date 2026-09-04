import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const COLORS = {
  primary: '#1B4332',
  accent: '#52B788',
  background: '#F9FAF8',
  surface: '#FFFFFF',
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  badgeGreen: '#D8F3DC',
  badgeText: '#1B4332',
  goldStar: '#F59E0B',
};

interface Product {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  customizable: boolean;
  image: string;
}

const CATEGORIES = [
  { id: '1', title: 'Bows', icon: 'bow-tie' },
  { id: '2', title: 'Earrings', icon: 'earring' },
  { id: '3', title: 'Headbands', icon: 'crown-outline' },
  { id: '4', title: 'Custom Kits', icon: 'scissors-cutting' },
  { id: '5', title: 'Gift Packs', icon: 'gift-outline' },
];

const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Floral Embroidery Hoop Earrings',
    price: 349,
    rating: 4.9,
    reviews: 42,
    customizable: true,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80',
  },
  {
    id: 'p2',
    title: 'Pearl Embellished Headband',
    price: 249,
    rating: 4.8,
    reviews: 18,
    customizable: false,
    image: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=500&q=80',
  },
  {
    id: 'p3',
    title: 'Satin Ribbon Bow Clip Pair',
    price: 199,
    rating: 5.0,
    reviews: 65,
    customizable: true,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80',
  },
  {
    id: 'p4',
    title: 'Daisy Drop Floral Earrings',
    price: 299,
    rating: 4.7,
    reviews: 31,
    customizable: true,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500&q=80',
  },
];

export default function HomeScreen(): React.JSX.Element {
  const [cartCount, setCartCount] = useState(0);

  const renderHeader = (): React.JSX.Element => (
    <>
      {/* Top Bar */}
      <View style={styles.topRow}>
        <View style={styles.logoRow}>
          <Text style={styles.brandTitle}>Ankart</Text>
          <Ionicons name="sparkles" size={18} color={COLORS.primary} style={{ marginLeft: 4 }} />
        </View>
        <View style={styles.avatarWrap}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80' }}
            style={styles.avatar}
          />
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
        <TextInput
          placeholder="Search handmade clips, bows, earrings..."
          placeholderTextColor={COLORS.textSecondary}
          style={styles.searchInput}
        />
      </View>

      {/* Hero Banner */}
      <View style={styles.bannerContainer}>
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80' }}
          style={styles.banner}
          imageStyle={styles.bannerImage}
        >
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerSubtitle}>Crafted for her unique style</Text>
            <TouchableOpacity style={styles.bannerBtn} activeOpacity={0.8}>
              <Text style={styles.bannerBtnText}>Shop the Look ✨</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>

      {/* Categories */}
      <View style={styles.catSection}>
        <Text style={styles.sectionHeading}>Categories</Text>
        <View style={styles.catGrid}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity key={item.id} style={styles.catPill} activeOpacity={0.7}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons
                  name={item.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                  size={22}
                  color={COLORS.primary}
                />
              </View>
              <Text style={styles.catLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Feed Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Artisan Creations</Text>
        <Text style={styles.sectionMore}>See All</Text>
      </View>
    </>
  );

  const renderProduct = ({ item }: ListRenderItemInfo<Product>): React.JSX.Element => (
    <View style={styles.card}>
      <View style={styles.cardImageBox}>
        <Image source={{ uri: item.image }} style={styles.cardImg} resizeMode="cover" />
        <TouchableOpacity style={styles.wishlistBtn} activeOpacity={0.8}>
          <Ionicons name="heart-outline" size={18} color="#475569" />
        </TouchableOpacity>
        {item.customizable && (
          <View style={styles.customBadge}>
            <Text style={styles.customBadgeText}>Customizable</Text>
          </View>
        )}
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color={COLORS.goldStar} />
          <Text style={styles.ratingText}>
            {item.rating} ({item.reviews})
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>₹{item.price}</Text>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setCartCount((prev) => prev + 1)}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={DUMMY_PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        renderItem={renderProduct}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    marginBottom: 10,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 8,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  bannerContainer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  banner: {
    height: 150,
    justifyContent: 'flex-end',
  },
  bannerImage: {
    borderRadius: 20,
  },
  bannerOverlay: {
    backgroundColor: 'rgba(27, 67, 50, 0.65)',
    padding: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  bannerSubtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bannerBtn: {
    marginTop: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  bannerBtnText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: 'bold',
  },
  catSection: {
    marginVertical: 14,
    paddingHorizontal: 16,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  catGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  catPill: {
    alignItems: 'center',
    width: 62,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  catLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 6,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sectionMore: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: '600',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 10,
    marginVertical: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFF2F0',
    elevation: 2,
  },
  cardImageBox: {
    width: '100%',
    height: 140,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  cardImg: {
    width: '100%',
    height: '100%',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 5,
    borderRadius: 14,
  },
  customBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: COLORS.badgeGreen,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  customBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.badgeText,
  },
  cardInfo: {
    padding: 10,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  priceText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});