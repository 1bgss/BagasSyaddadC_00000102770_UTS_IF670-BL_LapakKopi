import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/colors';

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  darkMode?: boolean;
};

export default function SectionTitle({
  title,
  subtitle,
  darkMode = false,
}: SectionTitleProps) {
  const theme = darkMode ? Colors.dark : Colors.light;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      {subtitle ? (
        <Text style={[styles.subtitle, { color: theme.subtext }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
});