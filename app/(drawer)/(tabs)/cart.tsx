// Cart Page

import React from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CartItemCard from '../../../components/CartItemCard';
import { useCart } from '../../../context/CartContext';
import { router } from 'expo-router';
import { useAppTheme } from '../../../context/ThemeContext';

export default function CartScreen() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const { theme } = useAppTheme();
  const colors = theme.colors;

  const handleCheckout = () => {
    router.push('/checkout');
  };

  const handleClearCart = () => {
    Alert.alert('Kosongkan Keranjang', 'Yakin mau hapus semua item?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus Semua',
        style: 'destructive',
        onPress: clearCart,
      },
    ]);
  };

  if (cartItems.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: colors.background }]}>
        <Ionicons name="cart-outline" size={70} color={colors.iconInactive} />
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Keranjang masih kosong
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
          Yuk tambahkan kopi favoritmu dulu ☕
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Keranjang Belanja</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {totalItems} item dipilih
          </Text>
        </View>

        <TouchableOpacity onPress={handleClearCart}>
          <Text style={[styles.clearText, { color: colors.danger }]}>Hapus Semua</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CartItemCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.summaryCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
            Total Item
          </Text>
          <Text style={[styles.summaryValue, { color: colors.text }]}>{totalItems}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
            Total Harga
          </Text>
          <Text style={[styles.summaryPrice, { color: colors.text }]}>
            Rp {totalPrice.toLocaleString('id-ID')}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.checkoutButton, { backgroundColor: colors.primary }]}
          onPress={handleCheckout}
        >
          <Ionicons name="bag-check-outline" size={18} color="#fff" />
          <Text style={styles.checkoutText}>Checkout Sekarang</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerRow: {
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 180,
  },
  summaryCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  summaryPrice: {
    fontSize: 20,
    fontWeight: '800',
  },
  checkoutButton: {
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '800',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    textAlign: 'center',
  },
});