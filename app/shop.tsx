import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';
import { coffeeProducts } from '../data/product';
import { useCart } from '../context/CartContext';
import { CoffeeProduct } from '../types/coffee';
import { useRouter } from 'expo-router';

export default function ShopScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();
  const router = useRouter();

  const categories = ['Semua', 'Biji Kopi', 'Bubuk Kopi'];

  const filteredProducts = coffeeProducts.filter((product: CoffeeProduct) => {
    const matchCategory =
      selectedCategory === 'Semua' || product.type === selectedCategory;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  const handleAddToCart = (item: CoffeeProduct) => {
    addToCart({
      id: item.id,
      name: item.name,
      type: item.type,
      price: item.price,
      image: item.image,
    });

    Alert.alert('Berhasil', `${item.name} ditambahkan ke keranjang 🛒`);
  };

  const handleOpenDetail = (item: CoffeeProduct) => {
  router.push({
    pathname: '/product-detail',
    params: { id: item.id },
  });
};

  const renderProduct = ({ item }: { item: CoffeeProduct }) => (
      <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => handleOpenDetail(item)}
      >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.cardBody}>
        <Text style={styles.type}>{item.type}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddToCart(item)}
        >
          <Feather name="plus" size={16} color={COLORS.white} />
          <Text style={styles.addButtonText}>Tambah</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Katalog Kopi</Text>
        <Text style={styles.subtitle}>Temukan kopi favoritmu ☕</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={18} color={COLORS.gray} />
        <TextInput
          placeholder="Cari produk kopi..."
          placeholderTextColor={COLORS.gray}
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Categories */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => {
          const isActive = selectedCategory === item;

          return (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                isActive && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  isActive && styles.categoryChipTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.productRow}
      />
    </View>
  );
}

const CARD_WIDTH = '48%';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },

  header: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.dark,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
    marginBottom: SPACING.md,
    ...SHADOW,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: COLORS.dark,
    fontSize: 14,
  },

  categoryList: {
    paddingBottom: SPACING.md,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderRadius: 999,
    marginRight: 10,
    ...SHADOW,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryChipText: {
    color: COLORS.dark,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryChipTextActive: {
    color: COLORS.white,
  },

  productList: {
    paddingBottom: 120,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },

  card: {
    width: CARD_WIDTH as any,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOW,
  },
  image: {
    width: '100%',
    height: 130,
  },

  cardBody: {
    padding: 12,
  },
  type: {
    fontSize: 11,
    color: COLORS.gray,
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.dark,
    minHeight: 38,
    marginBottom: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
});