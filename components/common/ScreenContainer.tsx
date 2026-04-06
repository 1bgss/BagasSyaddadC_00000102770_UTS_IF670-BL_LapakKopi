import React from 'react';
import { SafeAreaView, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';

type ScreenContainerProps = {
  children: React.ReactNode;
  darkMode?: boolean;
  style?: ViewStyle;
};

export default function ScreenContainer({
  children,
  darkMode = false,
  style,
}: ScreenContainerProps) {
  const theme = darkMode ? Colors.dark : Colors.light;

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.background },
        style,
      ]}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
});