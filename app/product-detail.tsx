// Bagian detail produk

import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { coffeeProducts } from '../data/product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const product = coffeeProducts.find((item) => item.id === id);

  if (!product) {
    return (
      <View style={styles.notFoundContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#BCAAA4" />
        <Text style={styles.notFoundTitle}>Produk tidak ditemukan</Text>
        <Text style={styles.notFoundText}>
          Produk yang kamu cari tidak tersedia.
        </Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      type: product.type,
      price: product.price,
      image: product.image,
    });

    Alert.alert('Berhasil', `${product.name} ditambahkan ke keranjang 🛒`);
  };

  const handleAddToWishlist = () => {
  if (!product) return;

  if (isInWishlist(product.id)) {
    Alert.alert('Sudah di Wishlist', `${product.name} sudah ada di wishlist kamu.`);
    return;
  }

  addToWishlist({
    id: product.id,
    name: product.name,
    type: product.type,
    price: product.price,
    image: product.image,
  });

    Alert.alert('Berhasil ❤️', `${product.name} ditambahkan ke wishlist.`);
    };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.typeBadge}>{product.type}</Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#F4B400" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <Text style={styles.name}>{product.name}</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={18} color="#6F4E37" />
            <Text style={styles.infoText}>Asal: {product.origin}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="flame-outline" size={18} color="#6F4E37" />
            <Text style={styles.infoText}>Roast Level: {product.roastLevel}</Text>
          </View>
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        <View style={styles.bottomCard}>
          <View>
            <Text style={styles.priceLabel}>Harga</Text>
            <Text style={styles.price}>
              Rp {product.price.toLocaleString('id-ID')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={handleAddToWishlist}
            >

            <Text style={styles.wishlistButtonText}>
            {isInWishlist(product.id) ? 'Sudah di Wishlist' : 'Add to Wishlist'}
            </Text>
            </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
            <Ionicons name="cart-outline" size={18} color="#fff" />
            <Text style={styles.buttonText}>Tambah ke Keranjang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F2',
  },
  image: {
    width: '100%',
    height: 280,
    backgroundColor: '#EDE0D4',
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  topRow: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    backgroundColor: '#EFE3D5',
    color: '#6F4E37',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#5D4037',
    fontWeight: '700',
  },
  name: {
    marginTop: 12,
    fontSize: 24,
    fontWeight: '800',
    color: '#3E2723',
  },
  infoCard: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4E342E',
    fontWeight: '600',
  },
  descriptionCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3E2723',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6D4C41',
    lineHeight: 22,
  },
  bottomCard: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  priceLabel: {
    fontSize: 12,
    color: '#8D6E63',
  },
  price: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: '#4E342E',
  },
  button: {
    marginTop: 14,
    backgroundColor: '#6F4E37',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: '#F8F5F2',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  notFoundTitle: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '800',
    color: '#3E2723',
  },
  notFoundText: {
    marginTop: 6,
    fontSize: 14,
    color: '#8D6E63',
    textAlign: 'center',
  },

  actionContainer: {
  marginTop: 20,
  gap: 12,
},

wishlistButton: {
  backgroundColor: '#FFFFFF',
  borderWidth: 1.5,
  borderColor: '#8D6E63',
  paddingVertical: 14,
  borderRadius: 14,
  alignItems: 'center',
},

wishlistButtonText: {
  color: '#6D4C41',
  fontWeight: '700',
  fontSize: 14,
},
});