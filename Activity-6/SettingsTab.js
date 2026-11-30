
import React, { useContext } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet
} from 'react-native';

import { AppContext } from './AppContext';

export default function SettingsTab() {
  const { theme, saving, updateTheme } = useContext(AppContext);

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
        Settings
      </Text>

      <View style={[
        styles.card,
        { backgroundColor: isDark ? '#334155' : '#FFFFFF' }
      ]}>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Dark Mode</Text>
            <Text style={styles.description}>
              Change your application theme
            </Text>
          </View>

          <Switch
            value={isDark}
            onValueChange={(value) =>
              updateTheme(value ? 'Dark' : 'Light')
            }
            disabled={saving}
            trackColor={{
              false: '#CBD5E1',
              true: '#3B82F6'
            }}
          />
        </View>

        {saving && (
          <Text style={styles.saving}>
            Saving...
          </Text>
        )}

        <Text style={styles.current}>
          Current Theme: {theme} Mode
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25
  },
  card: {
    padding: 22,
    borderRadius: 13,
    elevation: 3
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  label: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3B82F6'
  },
  description: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 5
  },
  saving: {
    color: '#F59E0B',
    marginTop: 15
  },
  current: {
    color: '#94A3B8',
    marginTop: 15,
    fontSize: 13
  }
});
