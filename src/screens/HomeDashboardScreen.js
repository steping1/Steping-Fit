import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

const { width } = Dimensions.get('window');

export default function HomeDashboardScreen({ navigation }) {
  const dailyPlan = [
    {
      id: 1,
      type: 'Workout',
      title: 'Strength Training',
      subtitle: '60 min · 5 exercises',
      color: Colors.primary[700],
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400',
    },
    {
      id: 2,
      type: 'Nutrition',
      title: 'Breakfast',
      subtitle: '350 kcal · 4 items',
      color: Colors.primary[700],
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400',
    },
  ];

  const metrics = [
    { label: 'Calories Burned', value: '450', icon: 'flame' },
    { label: 'Consumed', value: '2200', icon: 'restaurant' },
    { label: 'Streak', value: '7 Days', icon: 'trending-up' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft} />
          <Text style={styles.headerTitle}>Today</Text>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={24} color={Colors.secondary[700]} />
          </TouchableOpacity>
        </View>

        {/* Daily Plan */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Plan</Text>
          {dailyPlan.map((item) => (
            <TouchableOpacity key={item.id} style={styles.planCard} activeOpacity={0.8}>
              <View style={styles.planCardContent}>
                <View style={styles.planInfo}>
                  <Text style={[styles.planType, { color: item.color }]}>{item.type}</Text>
                  <Text style={styles.planTitle}>{item.title}</Text>
                  <Text style={styles.planSubtitle}>{item.subtitle}</Text>
                </View>
                <Image source={{ uri: item.image }} style={styles.planImage} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <View style={styles.metricsContainer}>
            {metrics.map((metric, index) => (
              <View key={index} style={styles.metricCard}>
                <Ionicons
                  name={metric.icon}
                  size={24}
                  color={Colors.primary[500]}
                  style={styles.metricIcon}
                />
                <Text style={styles.metricLabel}>{metric.label}</Text>
                <Text style={styles.metricValue}>{metric.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Next Class */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next Class</Text>
          <TouchableOpacity style={styles.classCard} activeOpacity={0.8}>
            <View style={styles.classCardContent}>
              <View style={styles.classInfo}>
                <Text style={styles.classTitle}>Yoga Flow</Text>
                <Text style={styles.classTime}>Tomorrow, 8:00 AM</Text>
              </View>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400' }}
                style={styles.classImage}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Trainer Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trainer Tips</Text>
          <TouchableOpacity style={styles.tipsCard} activeOpacity={0.8}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800' }}
              style={styles.tipsBackground}
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.tipsGradient}
            >
              <View style={styles.tipsContent}>
                <Text style={styles.tipsTitle}>Stay Hydrated</Text>
                <Text style={styles.tipsDescription}>
                  Drink at least 2 liters of water today.
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Floating Action Button */}
        <View style={styles.fabSpace} />
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('WorkoutPlayer')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[Colors.primary[400], Colors.primary[600]]}
          style={styles.fabGradient}
        >
          <Ionicons name="fitness" size={28} color={Colors.secondary[900]} />
        </LinearGradient>
      </TouchableOpacity>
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
    backgroundColor: Colors.secondary[50],
  },
  headerLeft: {
    width: 40,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  settingsButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.full,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing['2xl'],
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  planCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  planCardContent: {
    flexDirection: 'row',
    padding: Spacing.lg,
  },
  planInfo: {
    flex: 1,
  },
  planType: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginBottom: Spacing.xs,
  },
  planTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.xs,
  },
  planSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[500],
  },
  planImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadows.sm,
  },
  metricIcon: {
    marginBottom: Spacing.sm,
  },
  metricLabel: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
    marginBottom: Spacing.xs,
  },
  metricValue: {
    fontSize: FontSizes['2xl'],
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  classCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    ...Shadows.sm,
  },
  classCardContent: {
    flexDirection: 'row',
    padding: Spacing.lg,
  },
  classInfo: {
    flex: 1,
  },
  classTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.xs,
  },
  classTime: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[500],
  },
  classImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
  },
  tipsCard: {
    height: 200,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.md,
  },
  tipsBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  tipsGradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  tipsContent: {
    padding: Spacing.lg,
  },
  tipsTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  tipsDescription: {
    fontSize: FontSizes.base,
    color: Colors.white,
    opacity: 0.9,
  },
  fabSpace: {
    height: 80,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: Spacing.lg,
    width: 64,
    height: 64,
    borderRadius: BorderRadius.full,
    ...Shadows.lg,
  },
  fabGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.full,
  },
});
