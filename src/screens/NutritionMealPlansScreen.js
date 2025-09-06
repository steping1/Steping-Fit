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

export default function NutritionMealPlansScreen({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const mealPlans = [
    {
      id: 1,
      name: 'Weight Loss Plan',
      description: 'Low-calorie meal plan designed for sustainable weight loss',
      duration: '4 weeks',
      calories: '1200-1500 kcal/day',
      difficulty: 'Easy',
      price: 'Free',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
      meals: 3,
      recipes: 21,
      rating: 4.8,
      features: ['Low calorie', 'High protein', 'Balanced nutrition', 'Shopping lists'],
      color: Colors.primary[500],
    },
    {
      id: 2,
      name: 'Muscle Gain Plan',
      description: 'High-protein meal plan to support muscle building and recovery',
      duration: '6 weeks',
      calories: '2500-3000 kcal/day',
      difficulty: 'Moderate',
      price: '$9.99/month',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800',
      meals: 4,
      recipes: 42,
      rating: 4.9,
      features: ['High protein', 'Post-workout meals', 'Muscle recovery', 'Supplement guide'],
      color: Colors.secondary[600],
    },
    {
      id: 3,
      name: 'Mediterranean Diet',
      description: 'Heart-healthy Mediterranean-style eating plan',
      duration: '8 weeks',
      calories: '1800-2200 kcal/day',
      difficulty: 'Easy',
      price: '$14.99/month',
      image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800',
      meals: 3,
      recipes: 56,
      rating: 4.7,
      features: ['Heart healthy', 'Anti-inflammatory', 'Rich in omega-3', 'Wine included'],
      color: Colors.info,
    },
    {
      id: 4,
      name: 'Keto Lifestyle',
      description: 'Low-carb, high-fat ketogenic meal plan for fat burning',
      duration: '12 weeks',
      calories: '1600-2000 kcal/day',
      difficulty: 'Hard',
      price: '$19.99/month',
      image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800',
      meals: 3,
      recipes: 84,
      rating: 4.6,
      features: ['Ketogenic', 'Fat burning', 'Low carb', 'Macro tracking'],
      color: Colors.warning,
    },
  ];

  const activatePlan = (plan) => {
    Alert.alert(
      'Activate Meal Plan',
      `Do you want to activate "${plan.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Activate', 
          onPress: () => {
            setSelectedPlan(plan.id);
            Alert.alert('Success!', `${plan.name} has been activated!`);
          }
        }
      ]
    );
  };

  const renderMealPlan = (plan) => (
    <TouchableOpacity
      key={plan.id}
      style={styles.planCard}
      onPress={() => activatePlan(plan)}
      activeOpacity={0.8}
    >
      <View style={styles.planImageContainer}>
        <Image source={{ uri: plan.image }} style={styles.planImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.planImageGradient}
        >
          <View style={styles.planImageContent}>
            <View style={styles.planBadge}>
              <Text style={styles.planBadgeText}>{plan.difficulty}</Text>
            </View>
          </View>
        </LinearGradient>
        {selectedPlan === plan.id && (
          <View style={styles.activeBadge}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
          </View>
        )}
      </View>

      <View style={styles.planContent}>
        <View style={styles.planHeader}>
          <Text style={styles.planName}>{plan.name}</Text>
          <Text style={styles.planPrice}>{plan.price}</Text>
        </View>
        
        <Text style={styles.planDescription}>{plan.description}</Text>
        
        <View style={styles.planStats}>
          <View style={styles.planStat}>
            <Ionicons name="time-outline" size={16} color={plan.color} />
            <Text style={styles.planStatText}>{plan.duration}</Text>
          </View>
          <View style={styles.planStat}>
            <Ionicons name="flame-outline" size={16} color={plan.color} />
            <Text style={styles.planStatText}>{plan.calories}</Text>
          </View>
          <View style={styles.planStat}>
            <Ionicons name="restaurant-outline" size={16} color={plan.color} />
            <Text style={styles.planStatText}>{plan.meals} meals/day</Text>
          </View>
        </View>

        <View style={styles.planMeta}>
          <View style={styles.planRating}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.planRatingText}>{plan.rating}</Text>
            <Text style={styles.planRecipes}>({plan.recipes} recipes)</Text>
          </View>
        </View>

        <View style={styles.planFeatures}>
          {plan.features.slice(0, 2).map((feature, index) => (
            <View key={index} style={[styles.featureTag, { backgroundColor: plan.color + '20' }]}>
              <Text style={[styles.featureText, { color: plan.color }]}>{feature}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.activateButton, { backgroundColor: plan.color }]}
          onPress={() => activatePlan(plan)}
        >
          <Text style={styles.activateButtonText}>
            {selectedPlan === plan.id ? 'Active' : 'Activate Plan'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meal Plans</Text>
        <TouchableOpacity>
          <Ionicons name="filter-outline" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
      </View>

      {/* Active Plan Banner */}
      {selectedPlan && (
        <View style={styles.activePlanBanner}>
          <View style={styles.activePlanContent}>
            <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            <View style={styles.activePlanInfo}>
              <Text style={styles.activePlanTitle}>Active Plan</Text>
              <Text style={styles.activePlanName}>
                {mealPlans.find(p => p.id === selectedPlan)?.name}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('View Plan', 'Plan details coming soon!')}>
            <Text style={styles.viewPlanText}>View</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Choose Your Plan</Text>
          <Text style={styles.sectionSubtitle}>
            Select a meal plan that fits your goals and lifestyle
          </Text>
          
          {mealPlans.map(renderMealPlan)}
        </View>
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
  activePlanBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.success + '20',
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  activePlanContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activePlanInfo: {
    marginLeft: Spacing.md,
  },
  activePlanTitle: {
    fontSize: FontSizes.sm,
    color: Colors.success,
    fontWeight: '500',
  },
  activePlanName: {
    fontSize: FontSizes.base,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  viewPlanText: {
    fontSize: FontSizes.sm,
    color: Colors.success,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.sm,
  },
  sectionSubtitle: {
    fontSize: FontSizes.base,
    color: Colors.secondary[600],
    marginBottom: Spacing['2xl'],
    lineHeight: FontSizes.base * 1.4,
  },
  planCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius['2xl'],
    marginBottom: Spacing['2xl'],
    overflow: 'hidden',
    ...Shadows.md,
  },
  planImageContainer: {
    position: 'relative',
    height: 200,
  },
  planImage: {
    width: '100%',
    height: '100%',
  },
  planImageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
  },
  planImageContent: {
    padding: Spacing.lg,
  },
  planBadge: {
    backgroundColor: Colors.white + '90',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    alignSelf: 'flex-start',
  },
  planBadgeText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.secondary[900],
  },
  activeBadge: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.full,
    padding: Spacing.xs,
  },
  planContent: {
    padding: Spacing.lg,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  planName: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    flex: 1,
  },
  planPrice: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.primary[600],
  },
  planDescription: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
    lineHeight: FontSizes.sm * 1.4,
    marginBottom: Spacing.lg,
  },
  planStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  planStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  planStatText: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
    fontWeight: '500',
  },
  planMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  planRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  planRatingText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary[900],
  },
  planRecipes: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  planFeatures: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  featureTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  featureText: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  activateButton: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  activateButtonText: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: Colors.white,
  },
});
