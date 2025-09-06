import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

export default function ProfileScreen({ navigation }) {
  const [user] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    memberSince: 'January 2024',
    membershipType: 'Premium',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  });

  const stats = [
    { label: 'Workouts', value: '45', icon: 'fitness' },
    { label: 'Calories Burned', value: '12,450', icon: 'flame' },
    { label: 'Active Days', value: '28', icon: 'calendar' },
    { label: 'Current Streak', value: '7', icon: 'trending-up' },
  ];

  const menuItems = [
    {
      id: 1,
      title: 'Personal Information',
      subtitle: 'Update your personal details',
      icon: 'person-outline',
      onPress: () => Alert.alert('Coming Soon', 'Personal information editing will be available soon!'),
    },
    {
      id: 2,
      title: 'Membership',
      subtitle: 'View and manage your membership',
      icon: 'card-outline',
      onPress: () => navigation.navigate('Membership'),
    },
    {
      id: 3,
      title: 'Workout History',
      subtitle: 'View your past workouts',
      icon: 'time-outline',
      onPress: () => navigation.navigate('WorkoutHistory'),
    },
    {
      id: 4,
      title: 'Progress & Analytics',
      subtitle: 'Track your fitness progress',
      icon: 'analytics-outline',
      onPress: () => navigation.navigate('ProgressAnalytics'),
    },
    {
      id: 5,
      title: 'Health Data Sync',
      subtitle: 'Connect with health apps',
      icon: 'fitness-outline',
      onPress: () => navigation.navigate('HealthDataSync'),
    },
    {
      id: 6,
      title: 'Settings',
      subtitle: 'App preferences and privacy',
      icon: 'settings-outline',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      id: 7,
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'help-circle-outline',
      onPress: () => Alert.alert('Help & Support', 'Contact us at support@stepingfit.com'),
    },
    {
      id: 8,
      title: 'About',
      subtitle: 'App version and information',
      icon: 'information-circle-outline',
      onPress: () => Alert.alert('About StepingFit', 'Version 1.0.0\nBuilt with React Native & Expo'),
    },
  ];

  const achievements = [
    { id: 1, title: 'First Workout', description: 'Completed your first workout', icon: '🏃‍♂️', earned: true },
    { id: 2, title: '7 Day Streak', description: 'Worked out 7 days in a row', icon: '🔥', earned: true },
    { id: 3, title: 'Calorie Crusher', description: 'Burned 10,000 calories', icon: '⚡', earned: true },
    { id: 4, title: '30 Day Challenge', description: 'Complete 30 workouts', icon: '💪', earned: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Ionicons name="settings-outline" size={24} color={Colors.secondary[900]} />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <LinearGradient
            colors={[Colors.primary[400], Colors.primary[600]]}
            style={styles.profileGradient}
          >
            <View style={styles.profileHeader}>
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              <View style={styles.profileInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <View style={styles.membershipBadge}>
                  <Ionicons name="star" size={16} color={Colors.warning} />
                  <Text style={styles.membershipText}>{user.membershipType} Member</Text>
                </View>
              </View>
            </View>
            <Text style={styles.memberSince}>Member since {user.memberSince}</Text>
          </LinearGradient>
        </View>

        {/* Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Your Stats</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Ionicons name={stat.icon} size={24} color={Colors.primary[500]} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.achievementsList}>
              {achievements.filter(a => a.earned).map((achievement) => (
                <View key={achievement.id} style={styles.achievementCard}>
                  <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementDescription}>{achievement.description}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.8}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIconContainer}>
                  <Ionicons name={item.icon} size={22} color={Colors.primary[600]} />
                </View>
                <View style={styles.menuItemInfo}>
                  <Text style={styles.menuItemTitle}>{item.title}</Text>
                  <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.secondary[400]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => Alert.alert(
              'Logout',
              'Are you sure you want to logout?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Logout', style: 'destructive', onPress: () => navigation.navigate('Welcome') }
              ]
            )}
          >
            <Ionicons name="log-out-outline" size={20} color={Colors.error} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.secondary[50],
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
    color: Colors.secondary[900],
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.md,
  },
  profileGradient: {
    padding: Spacing.xl,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.lg,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  userEmail: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.9,
    marginBottom: Spacing.sm,
  },
  membershipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    alignSelf: 'flex-start',
    gap: Spacing.xs,
  },
  membershipText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.secondary[900],
  },
  memberSince: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.8,
  },
  statsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadows.sm,
  },
  statValue: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
    textAlign: 'center',
  },
  achievementsSection: {
    paddingLeft: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  achievementsList: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingRight: Spacing.lg,
  },
  achievementCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: 140,
    alignItems: 'center',
    ...Shadows.sm,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  achievementTitle: {
    fontSize: FontSizes.sm,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  achievementDescription: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
    textAlign: 'center',
    lineHeight: FontSizes.xs * 1.3,
  },
  menuSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuItemInfo: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.secondary[900],
    marginBottom: Spacing.xs,
  },
  menuItemSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  logoutSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.error,
    gap: Spacing.sm,
  },
  logoutText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.error,
  },
  bottomSpace: {
    height: 100,
  },
});
