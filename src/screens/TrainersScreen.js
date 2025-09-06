import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

export default function TrainersScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Available', 'Strength', 'Cardio', 'Yoga', 'Nutrition'];

  const trainers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      specialty: 'Strength Training',
      experience: '5 years',
      rating: 4.9,
      reviews: 124,
      price: '$80/hour',
      available: true,
      image: 'https://images.unsplash.com/photo-1594824804732-ca8db4394b12?w=400',
      bio: 'Certified personal trainer specializing in strength training and muscle building.',
      certifications: ['NASM-CPT', 'CSCS'],
    },
    {
      id: 2,
      name: 'Mike Chen',
      specialty: 'Cardio & HIIT',
      experience: '7 years',
      rating: 4.8,
      reviews: 89,
      price: '$75/hour',
      available: true,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
      bio: 'High-intensity interval training expert with focus on cardiovascular fitness.',
      certifications: ['ACSM-CPT', 'HIIT Specialist'],
    },
    {
      id: 3,
      name: 'Emma Davis',
      specialty: 'Yoga & Flexibility',
      experience: '6 years',
      rating: 4.9,
      reviews: 156,
      price: '$70/hour',
      available: false,
      image: 'https://images.unsplash.com/photo-1506629905607-45c4ac2b7e63?w=400',
      bio: 'Certified yoga instructor with expertise in Hatha and Vinyasa yoga styles.',
      certifications: ['RYT-500', 'Meditation Teacher'],
    },
    {
      id: 4,
      name: 'David Rodriguez',
      specialty: 'Nutrition Coaching',
      experience: '4 years',
      rating: 4.7,
      reviews: 67,
      price: '$85/hour',
      available: true,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Registered dietitian helping clients achieve their health goals through nutrition.',
      certifications: ['RD', 'CSSD'],
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      specialty: 'Pilates & Core',
      experience: '8 years',
      rating: 4.8,
      reviews: 203,
      price: '$75/hour',
      available: true,
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba4a2e6?w=400',
      bio: 'Pilates instructor focusing on core strength and postural alignment.',
      certifications: ['PMA-CPT', 'Reformer Certified'],
    },
  ];

  const filteredTrainers = trainers.filter(trainer => {
    const matchesSearch = trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trainer.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || 
                         (selectedFilter === 'Available' && trainer.available) ||
                         trainer.specialty.toLowerCase().includes(selectedFilter.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const renderTrainerCard = (trainer) => (
    <TouchableOpacity
      key={trainer.id}
      style={styles.trainerCard}
      onPress={() => navigation.navigate('TrainerProfile', { trainer })}
      activeOpacity={0.8}
    >
      <View style={styles.trainerHeader}>
        <Image source={{ uri: trainer.image }} style={styles.trainerImage} />
        <View style={styles.trainerInfo}>
          <View style={styles.trainerNameRow}>
            <Text style={styles.trainerName}>{trainer.name}</Text>
            {trainer.available && <View style={styles.availableBadge} />}
          </View>
          <Text style={styles.trainerSpecialty}>{trainer.specialty}</Text>
          <Text style={styles.trainerExperience}>{trainer.experience} experience</Text>
          
          <View style={styles.ratingRow}>
            <View style={styles.rating}>
              <Ionicons name="star" size={16} color={Colors.warning} />
              <Text style={styles.ratingText}>{trainer.rating}</Text>
              <Text style={styles.reviewsText}>({trainer.reviews} reviews)</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.trainerFooter}>
        <Text style={styles.trainerPrice}>{trainer.price}</Text>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => navigation.navigate('TrainerBooking', { trainer })}
        >
          <Text style={styles.bookButtonText}>Book Session</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Personal Trainers</Text>
        <TouchableOpacity>
          <Ionicons name="filter-outline" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={Colors.secondary[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search trainers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.secondary[500]}
          />
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.selectedFilterButton,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.selectedFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          {filteredTrainers.length} trainer{filteredTrainers.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {/* Trainers List */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.trainersList}
      >
        {filteredTrainers.map(renderTrainerCard)}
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
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.base,
    color: Colors.secondary[900],
  },
  filtersContainer: {
    marginBottom: Spacing.lg,
  },
  filtersContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  filterButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.secondary[200],
  },
  selectedFilterButton: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  filterText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.secondary[700],
  },
  selectedFilterText: {
    color: Colors.white,
  },
  statsContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statsText: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  trainersList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  trainerCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  trainerHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  trainerImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.md,
  },
  trainerInfo: {
    flex: 1,
  },
  trainerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  trainerName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginRight: Spacing.sm,
  },
  availableBadge: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.success,
  },
  trainerSpecialty: {
    fontSize: FontSizes.base,
    color: Colors.primary[600],
    fontWeight: '500',
    marginBottom: Spacing.xs,
  },
  trainerExperience: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
    marginBottom: Spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  ratingText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary[900],
  },
  reviewsText: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  trainerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.secondary[200],
  },
  trainerPrice: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  bookButton: {
    backgroundColor: Colors.primary[500],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  bookButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.white,
  },
});
