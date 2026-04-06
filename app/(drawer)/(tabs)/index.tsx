// Homepage

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { COLORS, SPACING, RADIUS, SHADOW } from '../../../constants/theme';
import { useCart } from '../../../context/CartContext';
import { coffeeProducts } from '../../../data/product';
import { useAppTheme } from '../../../context/ThemeContext';

export default function HomeScreen() {
  const { addToCart, totalItems } = useCart();
  const { isDarkMode, theme } = useAppTheme();

  const categories = [
    { id: 1, name: 'Biji Kopi', icon: 'coffee-outline' },
    { id: 2, name: 'Bubuk Kopi', icon: 'coffee-maker-outline' },
    { id: 3, name: 'Paket Hemat', icon: 'gift-outline' },
    { id: 4, name: 'Best Seller', icon: 'star-outline' },
  ];

  const goToShop = () => {
    router.push('/shop');
  };

  const goToCart = () => {
    router.push('/cart');
  };

  const formatRupiah = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const pageBg = theme.colors.background;
  const cardBg = isDarkMode ? '#2A211D' : COLORS.white;
  const softCardBg = isDarkMode ? '#2A211D' : COLORS.white;
  const borderColor = isDarkMode ? '#43352E' : '#EFE7E2';
  const iconBg = isDarkMode ? '#2F2621' : COLORS.white;
  const categoryIconBg = isDarkMode ? '#3A2D27' : '#F5EEE9';
  const shadowStyle = isDarkMode
    ? {
        shadowColor: '#000',
        shadowOpacity: 0.28,
        shadowRadius: 10,
        shadowOffset: { width: 0 as const, height: 4 as const },
        elevation: 6,
      }
    : SHADOW;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: pageBg }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.colors.textSecondary }]}>
            Selamat Datang, Coffee Lovers
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Image
          source={require('../../../assets/logo-lapakkopi.png')} 
          style={{ width: 26, height: 26, borderRadius: 13 }}
          />
        <Text style={[styles.title, { color: theme.colors.text }]}>
        Lapak Kopi
        </Text>
        </View>
        </View>

        <TouchableOpacity
          style={[
            styles.iconButton,
            { backgroundColor: iconBg, borderColor, borderWidth: isDarkMode ? 1 : 0 },
            shadowStyle,
          ]}
          onPress={goToCart}
        >
          <Feather name="shopping-cart" size={22} color={theme.colors.text} />

          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {totalItems > 99 ? '99+' : totalItems}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: softCardBg,
            borderColor,
            borderWidth: isDarkMode ? 1 : 0,
          },
          shadowStyle,
        ]}
      >
        <Feather name="search" size={20} color={theme.colors.textSecondary} />
        <TextInput
          placeholder="Cari kopi favoritmu..."
          placeholderTextColor={theme.colors.textSecondary}
          style={[styles.searchInput, { color: theme.colors.text }]}
        />
      </View>

      {/* Banner Promo */}
      <View style={[styles.banner, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.bannerTextWrap}>
          <Text style={styles.bannerSubtitle}>Promo Minggu Ini</Text>
          <Text style={styles.bannerTitle}>Diskon hingga 25%</Text>
          <Text style={styles.bannerDesc}>
            Untuk biji kopi pilihan nusantara terbaik
          </Text>

          <TouchableOpacity
            style={[
              styles.bannerButton,
              isDarkMode && { backgroundColor: '#2A211D' },
            ]}
            onPress={goToShop}
          >
            <Text
              style={[
                styles.bannerButtonText,
                { color: isDarkMode ? '#F5ECE6' : theme.colors.primary },
              ]}
            >
              Belanja Sekarang
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bannerIconWrap}>
          <MaterialCommunityIcons name="coffee" size={70} color={COLORS.white} />
        </View>
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Kategori</Text>
        <TouchableOpacity onPress={goToShop}>
          <Text style={[styles.sectionAction, { color: theme.colors.primary }]}>
            Lihat Semua
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesRow}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.categoryCard,
              {
                backgroundColor: cardBg,
                borderColor,
                borderWidth: isDarkMode ? 1 : 0,
              },
              shadowStyle,
            ]}
            onPress={goToShop}
          >
            <View
              style={[
                styles.categoryIconWrap,
                { backgroundColor: categoryIconBg },
              ]}
            >
              <MaterialCommunityIcons
                name={item.icon as any}
                size={26}
                color={theme.colors.primary}
              />
            </View>
            <Text style={[styles.categoryText, { color: theme.colors.text }]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Products */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Produk Populer
        </Text>
        <TouchableOpacity onPress={goToShop}>
          <Text style={[styles.sectionAction, { color: theme.colors.primary }]}>
            Lihat Semua
          </Text>
        </TouchableOpacity>
      </View>

      {coffeeProducts.map((product) => (
        <TouchableOpacity
          key={product.id}
          style={[
            styles.productCard,
            {
              backgroundColor: cardBg,
              borderColor,
              borderWidth: isDarkMode ? 1 : 0,
            },
            shadowStyle,
          ]}
          onPress={() => router.push(`/product/${product.id}`)}
        >
          <Image source={{ uri: product.image }} style={styles.productImage} />

          <View style={styles.productInfo}>
            <Text style={[styles.productType, { color: theme.colors.textSecondary }]}>
              {product.type}
            </Text>
            <Text style={[styles.productName, { color: theme.colors.text }]}>
              {product.name}
            </Text>
            <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
              {formatRupiah(product.price)}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
            onPress={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
          >
            <Feather name="plus" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.lg,
    paddingBottom: 120,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    marginBottom: SPACING.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },

  banner: {
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  bannerTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  bannerSubtitle: {
    color: '#F3E9E1',
    fontSize: 13,
    marginBottom: 4,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
  },
  bannerDesc: {
    color: '#F8F1EC',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  bannerButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
  },
  bannerButtonText: {
    fontWeight: '700',
    fontSize: 13,
  },
  bannerIconWrap: {
    width: 88,
    height: 88,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  sectionAction: {
    fontSize: 13,
    fontWeight: '700',
  },

  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  categoryCard: {
    width: '48%',
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  categoryIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },

  productCard: {
    flexDirection: 'row',
    borderRadius: RADIUS.xl,
    padding: 12,
    marginBottom: SPACING.md,
    alignItems: 'center',
  },
  productImage: {
    width: 82,
    height: 82,
    borderRadius: RADIUS.lg,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productType: {
    fontSize: 12,
    marginBottom: 4,
  },
  productName: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '800',
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
});