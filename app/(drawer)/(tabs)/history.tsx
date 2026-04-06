// History Page

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import ScreenContainer from '../../../components/common/ScreenContainer';
import SectionTitle from '../../../components/common/SectionTitle';
import EmptyState from '../../../components/common/EmptyState';
import { useHistory, Transaction } from '../../../context/HistoryContext';
import { useAppTheme } from '../../../context/ThemeContext';

type SortType = 'newest' | 'az' | 'za';

export default function HistoryScreen() {
  const router = useRouter();
  const { transactions } = useHistory();
  const { theme, isDarkMode } = useAppTheme();
  const colors = theme.colors;

  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState<SortType>('newest');

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchQuery.trim()) {
      result = result.filter((trx) =>
        trx.transactionId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortType === 'az') {
      result.sort((a, b) => a.transactionId.localeCompare(b.transactionId));
    } else if (sortType === 'za') {
      result.sort((a, b) => b.transactionId.localeCompare(a.transactionId));
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return result;
  }, [transactions, searchQuery, sortType]);

  const formatCurrency = (value: number) => {
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  const renderHistoryItem = ({ item }: { item: Transaction }) => {
    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
        onPress={() =>
          router.push({
            pathname: '/history-detail',
            params: { transactionId: item.transactionId },
          })
        }
      >
        <View style={styles.rowBetween}>
          <Text style={[styles.transactionId, { color: colors.text }]}>
            #{item.transactionId}
          </Text>
          <Text style={[styles.total, { color: colors.success }]}>
            {formatCurrency(item.grandTotal)}
          </Text>
        </View>

        <Text style={[styles.dateText, { color: colors.textSecondary }]}>
          {formatDate(item.createdAt)}
        </Text>

        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
            {item.items.length} produk
          </Text>
          <Text style={[styles.metaDot, { color: colors.textSecondary }]}>•</Text>
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>
            {item.totalItems} item
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.detailButton, { backgroundColor: colors.primary }]}
          onPress={() =>
            router.push({
              pathname: '/history-detail',
              params: { transactionId: item.transactionId },
            })
          }
        >
          <Text style={styles.detailButtonText}>Lihat Detail</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenContainer darkMode={isDarkMode}>
      <SectionTitle
        title="Riwayat"
        subtitle="Riwayat transaksi pembelian kopi"
        darkMode={isDarkMode}
      />

      <View style={styles.controlsContainer}>
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Cari Transaction ID..."
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
        />

        <View style={styles.sortRow}>
          <TouchableOpacity
            style={[
              styles.sortButton,
              {
                backgroundColor:
                  sortType === 'newest' ? colors.primary : colors.activeBg,
              },
            ]}
            onPress={() => setSortType('newest')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortType === 'newest' ? '#FFFFFF' : colors.text },
              ]}
            >
              Terbaru
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.sortButton,
              {
                backgroundColor: sortType === 'az' ? colors.primary : colors.activeBg,
              },
            ]}
            onPress={() => setSortType('az')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortType === 'az' ? '#FFFFFF' : colors.text },
              ]}
            >
              ID A-Z
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.sortButton,
              {
                backgroundColor: sortType === 'za' ? colors.primary : colors.activeBg,
              },
            ]}
            onPress={() => setSortType('za')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortType === 'za' ? '#FFFFFF' : colors.text },
              ]}
            >
              ID Z-A
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {filteredTransactions.length === 0 ? (
        <EmptyState
          title="Belum Ada Transaksi"
          subtitle="Checkout produk kopi dulu, nanti riwayat pembelian akan muncul di sini."
          darkMode={isDarkMode}
        />
      ) : (
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.transactionId}
          renderItem={renderHistoryItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  controlsContainer: {
    marginBottom: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 12,
  },
  sortRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionId: {
    fontSize: 16,
    fontWeight: '800',
  },
  total: {
    fontSize: 14,
    fontWeight: '700',
  },
  dateText: {
    marginTop: 6,
    fontSize: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  metaText: {
    fontSize: 13,
  },
  metaDot: {
    marginHorizontal: 8,
  },
  detailButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  detailButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
});