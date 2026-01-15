import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const SettingsScreen = ({ theme, setTheme }) => {
  const isDarkMode = theme === 'dark';
  const styles = createStyles(isDarkMode);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Theme</Text>
              <Text style={styles.settingDescription}>
                {isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              </Text>
            </View>
            <View style={styles.themeToggleContainer}>
              <Switch
                value={isDarkMode}
                onValueChange={toggleTheme}
                trackColor={{ false: '#767577', true: '#4CAF50' }}
                thumbColor={isDarkMode ? '#ffffff' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          
          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>App Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>

          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Data Source</Text>
            <Text style={styles.aboutValue}>PokéAPI</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for Pokémon fans
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const createStyles = (isDarkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
    },
    header: {
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      borderBottomWidth: 1,
      borderBottomColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      padding: 20,
    },
    section: {
      marginBottom: 30,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 15,
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
    },
    settingInfo: {
      flex: 1,
      marginRight: 16,
    },
    settingLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 4,
    },
    settingDescription: {
      fontSize: 14,
      color: isDarkMode ? '#b0b0b0' : '#666666',
    },
    themeToggleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    themeLabel: {
      fontSize: 20,
      opacity: 0.5,
    },
    themeLabelActive: {
      opacity: 1,
    },
    aboutItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: isDarkMode ? '#3a3a3a' : '#e0e0e0',
    },
    aboutLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    aboutValue: {
      fontSize: 16,
      color: isDarkMode ? '#b0b0b0' : '#666666',
    },
    footer: {
      alignItems: 'center',
      paddingVertical: 30,
    },
    footerText: {
      fontSize: 14,
      color: isDarkMode ? '#888888' : '#999999',
    },
  });
