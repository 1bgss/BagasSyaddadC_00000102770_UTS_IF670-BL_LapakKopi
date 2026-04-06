// History detail

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import ScreenContainer from '../components/common/ScreenContainer';
import { useHistory } from '../context/HistoryContext';

export default function HistoryDetailScreen() {
  const darkMode = false;
  const router = useRouter();
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransactionById } = useHistory();

  const transaction = getTransactionById(transactionId || '');

  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString('id-ID', {
      dateStyle: 'full',
      timeStyle: 'short',
    });
  };

  if (!transaction) {
    return (
      <ScreenContainer darkMode={darkMode}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>Transaksi Tidak Ditemukan</Text>
          <Text style={styles.notFoundSubtitle}>
            Data transaksi tidak tersedia atau belum tersimpan.
          </Text>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer darkMode={darkMode}>
      <FlatList
        data={transaction.items}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        ListHeaderComponent={
          <View>
            <Text style={styles.pageTitle}>Detail Transaksi</Text>

            <View style={styles.summaryCard}>
              <Text style={styles.transactionId}>#{transaction.transactionId}</Text>
              <Text style={styles.dateText}>{formatDate(transaction.createdAt)}</Text>

              <View style={styles.summaryMetaRow}>
                <Text style={styles.summaryMetaText}>
                  {transaction.items.length} produk
                </Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.summaryMetaText}>
                  {transaction.totalItems} item
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Produk Dibeli</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Image source={{ uri: item.image }} style={styles.productImage} />

            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productType}>{item.type}</Text>
              <Text style={styles.productPrice}>
                {formatCurrency(item.price)} x {item.quantity}
              </Text>
            </View>

            <Text style={styles.productSubtotal}>
              {formatCurrency(item.price * item.quantity)}
            </Text>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.footerContainer}>
            <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>

            <View style={styles.breakdownCard}>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Subtotal</Text>
                <Text style={styles.breakdownValue}>
                  {formatCurrency(transaction.subtotal)}
                </Text>
              </View>

              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Ongkir</Text>
                <Text style={styles.breakdownValue}>
                  {formatCurrency(transaction.shippingCost)}
                </Text>
              </View>

              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Biaya Admin</Text>
                <Text style={styles.breakdownValue}>
                  {formatCurrency(transaction.adminFee)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.breakdownRow}>
                <Text style={styles.grandTotalLabel}>Grand Total</Text>
                <Text style={styles.grandTotalValue}>
                  {formatCurrency(transaction.grandTotal)}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.shopAgainButton}
              onPress={() => router.push('/shop')}
            >
              <Text style={styles.shopAgainButtonText}>Belanja Lagi</Text>
            </TouchableOpacity>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4E342E',
    marginBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEBE9',
    marginBottom: 20,
  },
  transactionId: {
    fontSize: 18,
    fontWeight: '800',
    color: '#4E342E',
  },
  dateText: {
    marginTop: 6,
    fontSize: 13,
    color: '#8D6E63',
  },
  summaryMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  summaryMetaText: {
    fontSize: 13,
    color: '#5D4037',
  },
  metaDot: {
    marginHorizontal: 8,
    color: '#8D6E63',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#4E342E',
    marginBottom: 12,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EFEBE9',
    marginBottom: 12,
  },
  productImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#F5F5F5',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3E2723',
  },
  productType: {
    fontSize: 12,
    color: '#8D6E63',
    marginTop: 4,
  },
  productPrice: {
    fontSize: 13,
    color: '#5D4037',
    marginTop: 6,
  },
  productSubtotal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2E7D32',
    marginLeft: 8,
  },
  footerContainer: {
    marginTop: 8,
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEBE9',
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#5D4037',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3E2723',
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEBE9',
    marginVertical: 8,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#4E342E',
  },
  grandTotalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2E7D32',
  },
  shopAgainButton: {
    marginTop: 18,
    backgroundColor: '#4E342E',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  shopAgainButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#4E342E',
    marginBottom: 10,
    textAlign: 'center',
  },
  notFoundSubtitle: {
    fontSize: 14,
    color: '#8D6E63',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#4E342E',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});