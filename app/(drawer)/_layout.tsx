import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Image,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../../context/ThemeContext';
import { RADIUS, SHADOW, SPACING } from '../../constants/theme';

function CustomDrawerContent(props: any) {
  const router = useRouter();
  const pathname = usePathname();

  const { theme, isDarkMode, toggleTheme } = useAppTheme();

  const menuItems = [
    {
      label: 'Beranda',
      icon: 'home-outline',
      route: '/(drawer)/(tabs)',
      match: ['/(drawer)/(tabs)', '/(drawer)/(tabs)/index'],
    },
    {
      label: 'Wishlist',
      icon: 'heart-outline',
      route: '/(drawer)/(tabs)/wishlist',
      match: ['/(drawer)/(tabs)/wishlist'],
    },
    {
      label: 'Cart',
      icon: 'cart-outline',
      route: '/(drawer)/(tabs)/cart',
      match: ['/(drawer)/(tabs)/cart'],
    },
    {
      label: 'History',
      icon: 'time-outline',
      route: '/(drawer)/(tabs)/history',
      match: ['/(drawer)/(tabs)/history'],
    },
    {
      label: 'Profile',
      icon: 'person-outline',
      route: '/(drawer)/(tabs)/profile',
      match: ['/(drawer)/(tabs)/profile'],
    },
  ];

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.scrollContent,
        { backgroundColor: theme.colors.drawerBg },
      ]}
    >
      <View
        style={[
          styles.headerBox,
          {
            borderBottomColor: theme.colors.border,
            backgroundColor: theme.colors.drawerBg,
          },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Image
                source={require('../../assets/logo-lapakkopi.png')} 
                style={{ width: 28, height: 28, borderRadius: 14 }}
            />
            <Text style={[styles.appTitle, { color: theme.colors.primary }]}>
            Lapak Kopi
            </Text>
        </View>
      </View>

      <View style={styles.customSection}>
        {menuItems.map((item) => {
          const isActive = item.match.includes(pathname);

          return (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                {
                  backgroundColor: isActive
                    ? theme.colors.activeBg
                    : 'transparent',
                },
              ]}
              onPress={() => {
                props.navigation.closeDrawer();
                router.push(item.route as any);
              }}
            >
              <Ionicons
                name={item.icon as any}
                size={22}
                color={
                  isActive ? theme.colors.primary : theme.colors.iconInactive
                }
              />
              <Text
                style={[
                  styles.menuText,
                  {
                    color: isActive
                      ? theme.colors.primary
                      : theme.colors.text,
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View
        style={[
          styles.themeSection,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.themeLeft}>
          <Ionicons
            name={isDarkMode ? 'moon' : 'sunny'}
            size={22}
            color={theme.colors.primary}
          />
          <View>
            <Text style={[styles.themeTitle, { color: theme.colors.text }]}>
              Dark Mode
            </Text>
            <Text
              style={[
                styles.themeSubtitle,
                { color: theme.colors.textSecondary },
              ]}
            >
              Aktifkan mode gelap
            </Text>
          </View>
        </View>

        <Switch
          value={isDarkMode}
          onValueChange={toggleTheme}
          trackColor={{
            false: theme.colors.lightGray,
            true: theme.colors.secondary,
          }}
          thumbColor={isDarkMode ? theme.colors.primary : '#f4f3f4'}
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  const { theme } = useAppTheme();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerType: 'slide',
        drawerStyle: {
          backgroundColor: theme.colors.drawerBg,
        },
        headerStyle: {
          backgroundColor: theme.colors.headerBg,
        },
        headerTintColor: theme.colors.headerText,
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Lapak Kopi',
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flex: 1,
  },
  headerBox: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    marginBottom: SPACING.sm,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  appSubtitle: {
    marginTop: 4,
    fontSize: 13,
  },
  customSection: {
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: RADIUS.md,
    marginBottom: 6,
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
  },
  themeSection: {
    marginHorizontal: 12,
    marginTop: SPACING.lg,
    marginBottom: SPACING.lg,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOW,
  },
  themeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  themeTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  themeSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
});