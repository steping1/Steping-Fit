import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../constants/ThemeContext';
import { Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

export default function SettingsScreen({ navigation }) {
  const { isDark, colors, toggleTheme } = useTheme();
  
  const [settings, setSettings] = useState({
    notifications: true,
    workoutReminders: true,
    mealReminders: false,
    autoSync: true,
    shareProgress: true,
    locationServices: true,
    biometricLogin: false,
  });

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const settingsSections = [
    {
      title: 'Notifications',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          subtitle: 'Receive notifications from the app',
          type: 'toggle',
          value: settings.notifications,
          icon: 'notifications-outline',
        },
        {
          id: 'workoutReminders',
          title: 'Workout Reminders',
          subtitle: 'Get reminded about your scheduled workouts',
          type: 'toggle',
          value: settings.workoutReminders,
          icon: 'fitness-outline',
        },
        {
          id: 'mealReminders',
          title: 'Meal Reminders',
          subtitle: 'Get reminded to log your meals',
          type: 'toggle',
          value: settings.mealReminders,
          icon: 'restaurant-outline',
        },
      ],
    },
    {
      title: 'Appearance',
      items: [
        {
          id: 'darkMode',
          title: 'Dark Mode',
          subtitle: 'Use dark theme throughout the app',
          type: 'toggle',
          value: isDark,
          icon: 'moon-outline',
          onToggle: toggleTheme,
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          id: 'biometricLogin',
          title: 'Biometric Login',
          subtitle: 'Use fingerprint or face ID to login',
          type: 'toggle',
          value: settings.biometricLogin,
          icon: 'finger-print-outline',
        },
        {
          id: 'locationServices',
          title: 'Location Services',
          subtitle: 'Allow app to access your location',
          type: 'toggle',
          value: settings.locationServices,
          icon: 'location-outline',
        },
        {
          id: 'shareProgress',
          title: 'Share Progress',
          subtitle: 'Allow sharing progress with friends',
          type: 'toggle',
          value: settings.shareProgress,
          icon: 'share-outline',
        },
      ],
    },
    {
      title: 'Data & Sync',
      items: [
        {
          id: 'autoSync',
          title: 'Auto Sync',
          subtitle: 'Automatically sync data with cloud',
          type: 'toggle',
          value: settings.autoSync,
          icon: 'cloud-outline',
        },
        {
          id: 'exportData',
          title: 'Export Data',
          subtitle: 'Download your personal data',
          type: 'button',
          icon: 'download-outline',
          onPress: () => Alert.alert('Export Data', 'Your data export will be ready shortly!'),
        },
        {
          id: 'clearCache',
          title: 'Clear Cache',
          subtitle: 'Free up storage space',
          type: 'button',
          icon: 'trash-outline',
          onPress: () => Alert.alert(
            'Clear Cache',
            'Are you sure you want to clear app cache?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', onPress: () => Alert.alert('Success', 'Cache cleared successfully!') }
            ]
          ),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help Center',
          subtitle: 'Get help and find answers',
          type: 'button',
          icon: 'help-circle-outline',
          onPress: () => Alert.alert('Help Center', 'Visit our help center at help.stepingfit.com'),
        },
        {
          id: 'contact',
          title: 'Contact Support',
          subtitle: 'Get in touch with our team',
          type: 'button',
          icon: 'mail-outline',
          onPress: () => Alert.alert('Contact Support', 'Email us at support@stepingfit.com'),
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          subtitle: 'Help us improve the app',
          type: 'button',
          icon: 'chatbubble-outline',
          onPress: () => Alert.alert('Feedback', 'Thank you for helping us improve!'),
        },
      ],
    },
    {
      title: 'Legal',
      items: [
        {
          id: 'privacy',
          title: 'Privacy Policy',
          subtitle: 'Read our privacy policy',
          type: 'button',
          icon: 'shield-outline',
          onPress: () => Alert.alert('Privacy Policy', 'View our privacy policy at stepingfit.com/privacy'),
        },
        {
          id: 'terms',
          title: 'Terms of Service',
          subtitle: 'Read our terms of service',
          type: 'button',
          icon: 'document-text-outline',
          onPress: () => Alert.alert('Terms of Service', 'View our terms at stepingfit.com/terms'),
        },
        {
          id: 'licenses',
          title: 'Open Source Licenses',
          subtitle: 'View third-party licenses',
          type: 'button',
          icon: 'code-outline',
          onPress: () => Alert.alert('Licenses', 'View licenses at stepingfit.com/licenses'),
        },
      ],
    },
  ];

  const renderSettingItem = (item) => {
    if (item.type === 'toggle') {
      return (
        <View key={item.id} style={styles.settingItem}>
          <View style={styles.settingItemLeft}>
            <View style={styles.settingIconContainer}>
              <Ionicons name={item.icon} size={22} color={Colors.primary[600]} />
            </View>
            <View style={styles.settingItemInfo}>
              <Text style={styles.settingItemTitle}>{item.title}</Text>
              <Text style={styles.settingItemSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
          <Switch
            value={item.value}
            onValueChange={item.onToggle ? item.onToggle : (value) => updateSetting(item.id, value)}
            trackColor={{ false: colors.secondary[300], true: colors.primary[200] }}
            thumbColor={item.value ? colors.primary[500] : colors.secondary[500]}
          />
        </View>
      );
    }

    return (
      <TouchableOpacity
        key={item.id}
        style={styles.settingItem}
        onPress={item.onPress}
        activeOpacity={0.8}
      >
        <View style={styles.settingItemLeft}>
          <View style={styles.settingIconContainer}>
            <Ionicons name={item.icon} size={22} color={Colors.primary[600]} />
          </View>
          <View style={styles.settingItemInfo}>
            <Text style={styles.settingItemTitle}>{item.title}</Text>
            <Text style={styles.settingItemSubtitle}>{item.subtitle}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.secondary[400]} />
      </TouchableOpacity>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
    },
    headerTitle: {
      fontSize: FontSizes.xl,
      fontWeight: 'bold',
      color: colors.text,
    },
    headerRight: {
      width: 24,
    },
    section: {
      marginBottom: Spacing.xl,
    },
    sectionTitle: {
      fontSize: FontSizes.lg,
      fontWeight: 'bold',
      color: colors.text,
      paddingHorizontal: Spacing.lg,
      marginBottom: Spacing.md,
    },
    sectionContent: {
      backgroundColor: colors.surface,
      marginHorizontal: Spacing.lg,
      borderRadius: BorderRadius.xl,
      ...Shadows.sm,
    },
    settingItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.secondary[100],
    },
    settingItemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingIconContainer: {
      width: 40,
      height: 40,
      borderRadius: BorderRadius.lg,
      backgroundColor: colors.primary[100],
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: Spacing.md,
    },
    settingItemInfo: {
      flex: 1,
    },
    settingItemTitle: {
      fontSize: FontSizes.base,
      fontWeight: '600',
      color: colors.text,
      marginBottom: Spacing.xs,
    },
    settingItemSubtitle: {
      fontSize: FontSizes.sm,
      color: colors.textSecondary,
      lineHeight: FontSizes.sm * 1.3,
    },
    versionSection: {
      alignItems: 'center',
      paddingVertical: Spacing.xl,
    },
    versionText: {
      fontSize: FontSizes.base,
      fontWeight: '600',
      color: colors.secondary[700],
      marginBottom: Spacing.xs,
    },
    versionSubtext: {
      fontSize: FontSizes.sm,
      color: colors.secondary[500],
    },
    bottomSpace: {
      height: 100,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map(renderSettingItem)}
            </View>
          </View>
        ))}

        {/* App Version */}
        <View style={styles.versionSection}>
          <Text style={styles.versionText}>StepingFit v1.0.0</Text>
          <Text style={styles.versionSubtext}>Built with React Native & Expo</Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}
