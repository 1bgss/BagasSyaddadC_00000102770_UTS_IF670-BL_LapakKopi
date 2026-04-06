// Profile Page

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../../context/ThemeContext';

export default function ProfileScreen() {
  const { theme } = useAppTheme();
  const colors = theme.colors;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <View
          style={[
            styles.headerCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.avatarWrapper,
              {
                backgroundColor: colors.activeBg,
                borderColor: colors.primary,
              },
            ]}
          >
            <Image
              source={require('../../../assets/profile.jpg')}
              style={styles.avatar}
            />
          </View>

          <Text style={[styles.name, { color: colors.text }]}>BagasSyaddadC</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Mahasiswa Informatika, IF670-BL
          </Text>

          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.activeBg,
              },
            ]}
          >
            <Ionicons name="cafe-outline" size={16} color={colors.primary} />
            <Text style={[styles.badgeText, { color: colors.primary }]}>
              Lapak Kopi Dev
            </Text>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Informasi Profil
          </Text>

          <View
            style={[
              styles.infoCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: colors.activeBg,
                },
              ]}
            >
              <Ionicons name="person-outline" size={22} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Nama
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                BagasSyaddadC
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.infoCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: colors.activeBg,
                },
              ]}
            >
              <Ionicons name="id-card-outline" size={22} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                NIM
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                00000102770
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.infoCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: colors.activeBg,
                },
              ]}
            >
              <Ionicons name="school-outline" size={22} color={colors.primary} />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Program
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                Informatika
              </Text>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tentang</Text>

          <View
            style={[
              styles.aboutCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
            Profile ini merupakan halaman informasi saya pada platform{' '}
            <Text style={[styles.highlight, { color: colors.primary }]}>
            Lapak Kopi
            </Text>
            . Aplikasi ini difokuskan sebagai marketplace digital untuk jual beli
            biji maupun bubuk kopi, menghadirkan pengalaman transaksi yang mudah,
            cepat, dan terpercaya bagi pecinta kopi.
            </Text>
          </View>
        </View>

        {/* Footer Accent */}
        <View
          style={[
            styles.footerCard,
            {
              backgroundColor: colors.activeBg,
            },
          ]}
        >
          <Ionicons name="heart-outline" size={18} color={colors.primary} />
          <Text style={[styles.footerText, { color: colors.primary }]}>
            Built with passion for coffee ☕
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 30,
  },

  headerCard: {
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    marginBottom: 22,
  },
  avatarWrapper: {
    width: 118,
    height: 118,
    borderRadius: 59,
    padding: 4,
    borderWidth: 2,
    marginBottom: 14,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
    marginLeft: 4,
  },

  infoSection: {
    marginBottom: 22,
  },
  infoCard: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '800',
  },

  aboutSection: {
    marginBottom: 22,
  },
  aboutCard: {
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  highlight: {
    fontWeight: '800',
  },

  footerCard: {
    marginTop: 4,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '700',
  },
});