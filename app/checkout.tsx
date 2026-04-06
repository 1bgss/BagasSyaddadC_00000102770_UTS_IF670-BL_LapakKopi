// Page buat Checkout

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
import { useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';
import { useHistory } from '../context/HistoryContext';

export default function CheckoutScreen() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const { addTransaction } = useHistory();
  const router = useRouter();

  const shippingCost = 15000;
  const adminFee = 3000;
  const grandTotal = totalPrice + shippingCost + adminFee;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      Alert.alert(
        'Keranjang Kosong',
        'Tambahkan produk dulu sebelum membuat pesanan.'
      );
      return;
    }

    const transactionId = addTransaction({
    items: cartItems,
    subtotal: totalPrice,
    shippingCost,
    adminFee,
    grandTotal,
    })

    Alert.alert(
      'Pesanan Berhasil 🎉',
      `Terima kasih! Pesanan kopi kamu sedang kami proses.\n\nTransaction ID: ${transactionId}`,
      [
        {
          text: 'Lihat Riwayat',
          onPress: () => {
            clearCart();
            router.replace('/(tabs)/history');
          },
        },
        {
          text: 'OK',
          style: 'cancel',
          onPress: () => {
            clearCart();
            router.replace('/(tabs)');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemMeta}>
                {item.type} • {item.quantity}x
              </Text>
            </View>

            <Text style={styles.itemPrice}>
              Rp {(item.price * item.quantity).toLocaleString('id-ID')}
            </Text>
          </View>
        )}
        ListFooterComponent={
          <>
            <View style={styles.addressCard}>
              <Text style={styles.cardTitle}>Alamat Pengiriman</Text>
              <Text style={styles.addressText}>Salak Terbang</Text>
              <Text style={styles.addressText}>
                Jl. Kopi Nusantara No. 88, Jakarta
              </Text>
              <Text style={styles.addressText}>0812-3456-7890</Text>
            </View>

            <View style={styles.paymentCard}>
              <Text style={styles.cardTitle}>Metode Pembayaran</Text>
              <View style={styles.paymentRow}>
                <Ionicons name="card-outline" size={18} color="#6F4E37" />
                <Text style={styles.paymentText}>Transfer Bank / E-Wallet</Text>
              </View>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.cardTitle}>Rincian Pembayaran</Text>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Item ({totalItems})</Text>
                <Text style={styles.summaryValue}>
                  Rp {totalPrice.toLocaleString('id-ID')}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Ongkir</Text>
                <Text style={styles.summaryValue}>
                  Rp {shippingCost.toLocaleString('id-ID')}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Biaya Admin</Text>
                <Text style={styles.summaryValue}>
                  Rp {adminFee.toLocaleString('id-ID')}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.grandTotalLabel}>Grand Total</Text>
                <Text style={styles.grandTotalValue}>
                  Rp {grandTotal.toLocaleString('id-ID')}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.orderButton}
              onPress={handlePlaceOrder}
            >
              <Ionicons name="bag-check-outline" size={18} color="#fff" />
              <Text style={styles.orderButtonText}>Buat Pesanan</Text>
            </TouchableOpacity>
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F2',
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#3E2723',
    marginBottom: 14,
  },
  listContent: {
    paddingBottom: 24,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3E2723',
  },
  itemMeta: {
    marginTop: 4,
    fontSize: 12,
    color: '#8D6E63',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4E342E',
    marginLeft: 12,
  },
  addressCard: {
    marginTop: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  paymentCard: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  summaryCard: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3E2723',
    marginBottom: 10,
  },
  addressText: {
    fontSize: 14,
    color: '#6D4C41',
    marginBottom: 4,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paymentText: {
    fontSize: 14,
    color: '#4E342E',
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6D4C41',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3E2723',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0D6CF',
    marginVertical: 8,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3E2723',
  },
  grandTotalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#6F4E37',
  },
  orderButton: {
    marginTop: 16,
    backgroundColor: '#6F4E37',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  orderButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});