
import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function HomeTab() {
  const { theme, saving } = useContext(AppContext);

  const isDark = theme === 'Dark';

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? '#1E293B' : '#F1F5F9' }
    ]}>
      <Text style={[
        styles.title,
        { color: isDark ? '#FFFFFF' : '#1E293B' }
      ]}>
        Welcome To my Home!
      </Text>

      <Text style={[
        styles.description,
        { color: isDark ? '#CBD5E1' : '#64748B' }
      ]}>
        This is your Home Screen.
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: isDark ? '#334155' : '#FFFFFF' }
      ]}>
        <Text style={styles.label}>Current Theme</Text>

        <Text style={styles.theme}>
          {theme} Mode
        </Text>

        {saving && (
          <Text style={styles.saving}>
            Updating theme...
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 9
  },
  description: {
    fontSize: 15,
    marginBottom: 30
  },
  card: {
    width: '100%',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3
  },
  label: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 10
  },
  theme: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6'
  },
  saving: {
    marginTop: 12,
    color: '#F59E0B'
  }
});
