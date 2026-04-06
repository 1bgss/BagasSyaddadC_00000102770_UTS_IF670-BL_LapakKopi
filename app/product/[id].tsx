// app/product/[id].tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { coffeeProducts } from '../../data/product';
import { useCart } from '../../context/CartContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const product = coffeeProducts.find((item) => item.id === String(id));

  const formatRupiah = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product);
    Alert.alert('Berhasil', `${product.name} ditambahkan ke keranjang 🛒`);
  };

  if (!product) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Produk tidak ditemukan 😢</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Detail Produk',
        }}
      />

      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Image source={{ uri: product.image }} style={styles.image} />

          <View style={styles.content}>
            <Text style={styles.type}>{product.type}</Text>
            <Text style={styles.name}>{product.name}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#FBC02D" />
              <Text style={styles.ratingText}>{product.rating}</Text>
              <Text style={styles.stockText}>• Stok: {product.stock}</Text>
            </View>

            <Text style={styles.price}>{formatRupiah(product.price)}</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Origin</Text>
                <Text style={styles.infoValue}>{product.origin}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Roast Level</Text>
                <Text style={styles.infoValue}>{product.roastLevel}</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Deskripsi</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        </ScrollView>

        <View style={styles.bottomBar}>
          <View>
            <Text style={styles.bottomPriceLabel}>Harga</Text>
            <Text style={styles.bottomPrice}>{formatRupiah(product.price)}</Text>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Ionicons name="cart-outline" size={18} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Tambah ke Keranjang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F2',
  },
  scrollContent: {
    paddingBottom: 140,
  },
  image: {
    width: '100%',
    height: 320,
    backgroundColor: '#EDE0D4',
  },
  content: {
    padding: 16,
  },
  type: {
    fontSize: 13,
    color: '#8D6E63',
    marginBottom: 6,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: '#3E2723',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  ratingText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '700',
    color: '#4E342E',
  },
  stockText: {
    marginLeft: 8,
    fontSize: 13,
    color: '#6D4C41',
  },
  price: {
    marginTop: 14,
    fontSize: 28,
    fontWeight: '800',
    color: '#4E342E',
  },
  infoCard: {
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#8D6E63',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3E2723',
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: '800',
    color: '#3E2723',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#5D4037',
  },
  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bottomPriceLabel: {
    fontSize: 12,
    color: '#8D6E63',
  },
  bottomPrice: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: '800',
    color: '#3E2723',
  },
  addButton: {
    backgroundColor: '#6F4E37',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  notFoundContainer: {
    flex: 1,
    backgroundColor: '#F8F5F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6D4C41',
  },
});