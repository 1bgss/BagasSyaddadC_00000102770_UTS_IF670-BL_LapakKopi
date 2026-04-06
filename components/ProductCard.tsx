// untuk tampilan produk

import React from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { CoffeeProduct } from '../types/coffee';
import { useCart } from '../context/CartContext';

type ProductCardProps = {
  product: CoffeeProduct;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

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

  const handleGoToDetail = () => {
    router.push(`/product-detail?id=${product.id}`);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={handleGoToDetail}
    >
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.typeBadge}>{product.type}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#F4B400" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.origin}>Asal: {product.origin}</Text>
        <Text style={styles.roast}>Roast: {product.roastLevel}</Text>

        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.priceLabel}>Harga</Text>
            <Text style={styles.price}>
              Rp {product.price.toLocaleString('id-ID')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleAddToCart}
          >
            <Ionicons name="cart-outline" size={18} color="#fff" />
            <Text style={styles.buttonText}>Tambah</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 190,
    backgroundColor: '#EDE0D4',
  },
  content: {
    padding: 14,
  },
  topRow: {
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
    fontSize: 13,
    color: '#5D4037',
    fontWeight: '600',
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3E2723',
    marginTop: 10,
  },
  origin: {
    marginTop: 6,
    fontSize: 13,
    color: '#6D4C41',
  },
  roast: {
    marginTop: 2,
    fontSize: 13,
    color: '#6D4C41',
  },
  description: {
    marginTop: 10,
    fontSize: 13,
    color: '#7B5E57',
    lineHeight: 18,
  },
  bottomRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 12,
    color: '#8D6E63',
  },
  price: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: '800',
    color: '#4E342E',
  },
  button: {
    backgroundColor: '#6F4E37',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});