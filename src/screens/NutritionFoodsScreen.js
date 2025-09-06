import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

export default function NutritionFoodsScreen({ navigation, route }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Fruits', 'Vegetables', 'Proteins', 'Grains', 'Dairy', 'Snacks'];

  const foods = [
    {
      id: 1,
      name: 'Banana',
      category: 'Fruits',
      calories: 89,
      serving: '1 medium (118g)',
      carbs: 23,
      protein: 1,
      fat: 0.3,
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
    },
    {
      id: 2,
      name: 'Chicken Breast',
      category: 'Proteins',
      calories: 165,
      serving: '100g',
      carbs: 0,
      protein: 31,
      fat: 3.6,
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    },
    {
      id: 3,
      name: 'Broccoli',
      category: 'Vegetables',
      calories: 34,
      serving: '1 cup (91g)',
      carbs: 7,
      protein: 3,
      fat: 0.4,
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
    },
    {
      id: 4,
      name: 'Brown Rice',
      category: 'Grains',
      calories: 216,
      serving: '1 cup cooked (195g)',
      carbs: 45,
      protein: 5,
      fat: 1.8,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    },
    {
      id: 5,
      name: 'Greek Yogurt',
      category: 'Dairy',
      calories: 100,
      serving: '1 cup (245g)',
      carbs: 6,
      protein: 17,
      fat: 0.4,
      image: 'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=400',
    },
    {
      id: 6,
      name: 'Almonds',
      category: 'Snacks',
      calories: 164,
      serving: '28g (23 almonds)',
      carbs: 6,
      protein: 6,
      fat: 14,
      image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
    },
    {
      id: 7,
      name: 'Salmon',
      category: 'Proteins',
      calories: 208,
      serving: '100g',
      carbs: 0,
      protein: 25,
      fat: 12,
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    },
    {
      id: 8,
      name: 'Avocado',
      category: 'Fruits',
      calories: 234,
      serving: '1 medium (150g)',
      carbs: 12,
      protein: 3,
      fat: 21,
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400',
    },
  ];

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderFoodItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.foodCard}
      onPress={() => addFood(item)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.foodImage} />
      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodServing}>{item.serving}</Text>
        <Text style={styles.foodCalories}>{item.calories} kcal</Text>
        
        <View style={styles.macroInfo}>
          <View style={styles.macroItem}>
            <Text style={styles.macroLabel}>C</Text>
            <Text style={styles.macroValue}>{item.carbs}g</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroLabel}>P</Text>
            <Text style={styles.macroValue}>{item.protein}g</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroLabel}>F</Text>
            <Text style={styles.macroValue}>{item.fat}g</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={24} color={Colors.primary[600]} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const addFood = (food) => {
    // Add food logic here
    console.log('Adding food:', food.name);
    
    const targetMealId = route.params?.targetMealId || 1;
    
    // Navigate back with the selected food data
    navigation.navigate('NutritionDiary', {
      selectedFood: { ...food, targetMealId },
      timestamp: Date.now() // To trigger re-render
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Food</Text>
        <TouchableOpacity>
          <Ionicons name="barcode-outline" size={24} color={Colors.secondary[900]} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={Colors.secondary[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search foods..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={Colors.secondary[500]}
          />
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.selectedCategoryButton,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.selectedCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Food List */}
      <FlatList
        data={filteredFoods}
        renderItem={renderFoodItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.foodList}
        numColumns={1}
      />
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
  categoriesContainer: {
    marginBottom: Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.secondary[200],
  },
  selectedCategoryButton: {
    backgroundColor: Colors.primary[500],
    borderColor: Colors.primary[500],
  },
  categoryText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.secondary[700],
  },
  selectedCategoryText: {
    color: Colors.white,
  },
  foodList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  foodCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    ...Shadows.sm,
  },
  foodImage: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.md,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: FontSizes.base,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.xs,
  },
  foodServing: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
    marginBottom: Spacing.xs,
  },
  foodCalories: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.primary[600],
    marginBottom: Spacing.sm,
  },
  macroInfo: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  macroItem: {
    alignItems: 'center',
  },
  macroLabel: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[500],
    fontWeight: '500',
  },
  macroValue: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[700],
    fontWeight: '600',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
});
