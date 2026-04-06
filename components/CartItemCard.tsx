// untuk tampilan CartItem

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
import { CartItem } from '../context/CartContext';
import { useCart } from '../context/CartContext';
import { useAppTheme } from '../context/ThemeContext';

type CartItemCardProps = {
  item: CartItem;
};

export default function CartItemCard({ item }: CartItemCardProps) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();
  const { theme } = useAppTheme();
  const colors = theme.colors;

  const subtotal = item.price * item.quantity;

  const handleRemove = () => {
    Alert.alert('Hapus Produk', `Yakin mau hapus ${item.name} dari keranjang?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => removeFromCart(item.id),
      },
    ]);
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
            {item.name}
          </Text>

          <TouchableOpacity onPress={handleRemove}>
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.meta, { color: colors.textSecondary }]}>{item.type}</Text>

        <Text style={[styles.price, { color: colors.text }]}>
          Rp {item.price.toLocaleString('id-ID')}
        </Text>

        <View style={styles.bottomRow}>
          <View
            style={[
              styles.qtyBox,
              {
                backgroundColor: colors.activeBg,
                borderColor: colors.border,
              },
            ]}
          >
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => decreaseQty(item.id)}
            >
              <Ionicons name="remove" size={16} color={colors.text} />
            </TouchableOpacity>

            <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => increaseQty(item.id)}
            >
              <Ionicons name="add" size={16} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View>
            <Text style={[styles.subtotalLabel, { color: colors.textSecondary }]}>
              Subtotal
            </Text>
            <Text style={[styles.subtotal, { color: colors.text }]}>
              Rp {subtotal.toLocaleString('id-ID')}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    marginBottom: 14,
    overflow: 'hidden',
    flexDirection: 'row',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  image: {
    width: 110,
    height: '100%',
    minHeight: 150,
    backgroundColor: '#EDE0D4',
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
  },
  meta: {
    marginTop: 6,
    fontSize: 12,
  },
  price: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '700',
  },
  bottomRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderWidth: 1,
  },
  qtyButton: {
    padding: 6,
  },
  qtyText: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
  },
  subtotalLabel: {
    fontSize: 11,
    textAlign: 'right',
  },
  subtotal: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'right',
  },
});