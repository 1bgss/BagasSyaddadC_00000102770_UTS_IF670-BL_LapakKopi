// Wishlist Page 

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import ScreenContainer from '../../../components/common/ScreenContainer';
import SectionTitle from '../../../components/common/SectionTitle';
import EmptyState from '../../../components/common/EmptyState';
import { useWishlist, WishlistItem } from '../../../context/WishlistContext';
import { useCart } from '../../../context/CartContext';
import { useAppTheme } from '../../../context/ThemeContext';

export default function WishlistScreen() {
  const { isDarkMode, theme } = useAppTheme();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const handleDelete = (item: WishlistItem) => {
    removeFromWishlist(item.id);
    Alert.alert('Dihapus', `${item.name} dihapus dari wishlist.`);
  };

  const handleMoveToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      type: item.type,
      price: item.price,
      image: item.image,
    });

    removeFromWishlist(item.id);

    Alert.alert(
      'Masuk ke Keranjang 🛒',
      `${item.name} dipindahkan ke keranjang.`
    );
  };

  const cardBg = isDarkMode ? '#2A211D' : '#FFFFFF';
  const borderColor = isDarkMode ? '#43352E' : '#EFEBE9';
  const imageBg = isDarkMode ? '#3A2D27' : '#F5F5F5';
  const helperTextColor = theme.colors.textSecondary;

  const renderRightActions = (item: WishlistItem) => {
    return (
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.swipeActionButton, styles.cartAction]}
          onPress={() => handleMoveToCart(item)}
        >
          <Text style={styles.swipeActionText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.swipeActionButton, styles.deleteAction]}
          onPress={() => handleDelete(item)}
        >
          <Text style={styles.swipeActionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderWishlistItem = ({ item }: { item: WishlistItem }) => {
    return (
      <Swipeable renderRightActions={() => renderRightActions(item)}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: cardBg,
              borderColor,
            },
          ]}
        >
          <Image
            source={{ uri: item.image }}
            style={[styles.productImage, { backgroundColor: imageBg }]}
          />

          <View style={styles.productInfo}>
            <Text style={[styles.productName, { color: theme.colors.text }]}>
              {item.name}
            </Text>
            <Text style={[styles.productType, { color: theme.colors.textSecondary }]}>
              {item.type}
            </Text>
            <Text style={[styles.productPrice, { color: theme.colors.success }]}>
              {formatCurrency(item.price)}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.quickCartButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => handleMoveToCart(item)}
          >
            <Text style={styles.quickCartButtonText}>+ Cart</Text>
          </TouchableOpacity>
        </View>
      </Swipeable>
    );
  };

  return (
    <ScreenContainer darkMode={isDarkMode}>
      <SectionTitle
        title="Wishlist"
        subtitle="Produk kopi favoritmu"
        darkMode={isDarkMode}
      />

      {wishlistItems.length === 0 ? (
        <EmptyState
          title="Wishlist Masih Kosong"
          subtitle="Tambahkan produk favorit dari halaman detail produk."
          darkMode={isDarkMode}
        />
      ) : (
        <>
          <Text style={[styles.helperText, { color: helperTextColor }]}>
            Geser ke kiri untuk Add to Cart atau Delete.
          </Text>

          <FlatList
            data={wishlistItems}
            keyExtractor={(item) => item.id}
            renderItem={renderWishlistItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  helperText: {
    fontSize: 12,
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  productImage: {
    width: 72,
    height: 72,
    borderRadius: 12,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
  },
  productType: {
    fontSize: 12,
    marginTop: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 6,
  },
  quickCartButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginLeft: 8,
  },
  quickCartButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  actionsContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  swipeActionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 110,
    borderRadius: 16,
    marginLeft: 8,
  },
  cartAction: {
    backgroundColor: '#6D4C41',
  },
  deleteAction: {
    backgroundColor: '#C62828',
  },
  swipeActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});