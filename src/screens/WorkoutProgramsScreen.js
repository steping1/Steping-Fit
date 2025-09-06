import React, { useState } from 'react';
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

export default function WorkoutProgramsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('programs');

  const programs = [
    {
      id: 1,
      title: 'Strength & Conditioning',
      duration: '4 weeks · 5 days',
      level: 'Beginner',
      equipment: 'Full Gym',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800',
      description: 'Build strength and endurance with a mix of weightlifting and cardio exercises.',
    },
    {
      id: 2,
      title: 'Lean Muscle Gain',
      duration: '6 weeks · 4 days',
      level: 'Intermediate',
      equipment: 'Dumbbells',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800',
      description: 'Focus on building lean muscle mass with targeted workouts and nutrition guidance.',
    },
    {
      id: 3,
      title: 'Weight Loss Challenge',
      duration: '8 weeks · 3 days',
      level: 'Advanced',
      equipment: 'Bodyweight',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
      description: 'Lose weight and improve your fitness with a comprehensive program.',
    },
  ];

  const tabs = [
    { id: 'programs', label: 'Programs' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'history', label: 'History' },
  ];

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'calendar') {
      navigation.navigate('WorkoutCalendar');
    } else if (tabId === 'history') {
      navigation.navigate('WorkoutHistory');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Workouts</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.activeTab]}
            onPress={() => handleTabPress(tab.id)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Programs by Goal</Text>
          
          {programs.map((program) => (
            <TouchableOpacity
              key={program.id}
              style={styles.programCard}
              onPress={() => navigation.navigate('WorkoutPlayer', { program })}
              activeOpacity={0.8}
            >
              <View style={styles.programImageContainer}>
                <Image source={{ uri: program.image }} style={styles.programImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.6)']}
                  style={styles.programImageGradient}
                >
                  <View style={styles.programImageContent}>
                    <Text style={styles.programImageTitle}>{program.title}</Text>
                    <Text style={styles.programImageDuration}>{program.duration}</Text>
                  </View>
                </LinearGradient>
              </View>
              
              <View style={styles.programInfo}>
                <Text style={styles.programDescription}>{program.description}</Text>
                <View style={styles.programMeta}>
                  <View style={styles.programMetaItem}>
                    <Text style={styles.programMetaLabel}>{program.level}</Text>
                    <Text style={styles.programMetaDivider}>·</Text>
                    <Text style={styles.programMetaText}>Equipment: {program.equipment}</Text>
                  </View>
                  <View style={styles.programRating}>
                    <Ionicons name="star" size={16} color={Colors.primary[500]} />
                    <Text style={styles.programRatingText}>{program.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary[200],
  },
  tab: {
    paddingVertical: Spacing.md,
    marginRight: Spacing['3xl'],
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.primary[500],
  },
  tabText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary[500],
  },
  activeTabText: {
    color: Colors.primary[500],
  },
  content: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.lg,
  },
  programCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    marginBottom: Spacing['2xl'],
    borderWidth: 1,
    borderColor: Colors.secondary[100],
    ...Shadows.sm,
  },
  programImageContainer: {
    position: 'relative',
    height: 160,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    overflow: 'hidden',
  },
  programImage: {
    width: '100%',
    height: '100%',
  },
  programImageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
  },
  programImageContent: {
    padding: Spacing.lg,
  },
  programImageTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  programImageDuration: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[200],
  },
  programInfo: {
    padding: Spacing.lg,
  },
  programDescription: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
    marginBottom: Spacing.lg,
    lineHeight: FontSizes.sm * 1.5,
  },
  programMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  programMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  programMetaLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary[900],
  },
  programMetaDivider: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[400],
    marginHorizontal: Spacing.sm,
  },
  programMetaText: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  programRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  programRatingText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.primary[500],
  },
});
