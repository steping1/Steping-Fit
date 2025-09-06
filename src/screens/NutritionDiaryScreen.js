import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSizes, BorderRadius, Shadows } from '../constants/theme';

export default function NutritionDiaryScreen({ navigation, route }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dailyGoal] = useState(2000);
  const [consumed, setConsumed] = useState(1450);
  const [meals, setMeals] = useState([
    {
      id: 1,
      name: 'Breakfast',
      time: '08:00',
      calories: 420,
      foods: [
        { id: 1, name: 'Oatmeal with berries', calories: 250, quantity: 1 },
        { id: 2, name: 'Greek yogurt', calories: 120, quantity: 1 },
        { id: 3, name: 'Orange juice', calories: 50, quantity: 1 },
      ],
    },
    {
      id: 2,
      name: 'Lunch',
      time: '13:00',
      calories: 650,
      foods: [
        { id: 4, name: 'Grilled chicken salad', calories: 350, quantity: 1 },
        { id: 5, name: 'Brown rice', calories: 200, quantity: 1 },
        { id: 6, name: 'Green tea', calories: 0, quantity: 1 },
      ],
    },
    {
      id: 3,
      name: 'Snack',
      time: '16:00',
      calories: 180,
      foods: [
        { id: 7, name: 'Apple', calories: 80, quantity: 1 },
        { id: 8, name: 'Almonds (20g)', calories: 100, quantity: 1 },
      ],
    },
    {
      id: 4,
      name: 'Dinner',
      time: '19:00',
      calories: 200,
      foods: [
        { id: 9, name: 'Grilled salmon', calories: 200, quantity: 1 },
      ],
    },
  ]);

  // Seçilen yemeği işle
  useEffect(() => {
    if (route.params?.selectedFood) {
      const selectedFood = route.params.selectedFood;
      const targetMealId = selectedFood.targetMealId || 1;
      addFoodToMeal(selectedFood, targetMealId);
      
      // Clear the params to prevent re-adding
      navigation.setParams({ selectedFood: null });
    }
  }, [route.params?.selectedFood, route.params?.timestamp]);

  // Fonksiyonlar
  const addFoodToMeal = (food, mealId = 1) => {
    const newFood = {
      id: Date.now(), // Unique ID
      name: food.name,
      calories: food.calories,
      quantity: 1,
    };

    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === mealId 
          ? {
              ...meal,
              foods: [...meal.foods, newFood],
              calories: meal.calories + food.calories
            }
          : meal
      )
    );
    
    setConsumed(prev => prev + food.calories);
    Alert.alert('Success!', `${food.name} added to ${meals.find(m => m.id === mealId)?.name || 'Breakfast'}!`);
  };
  const removeFood = (mealId, foodId) => {
    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === mealId 
          ? {
              ...meal,
              foods: meal.foods.filter(food => food.id !== foodId),
              calories: meal.foods
                .filter(food => food.id !== foodId)
                .reduce((sum, food) => sum + (food.calories * food.quantity), 0)
            }
          : meal
      )
    );
    
    // Toplam kaloriyi güncelle
    updateTotalCalories();
  };

  const updateFoodQuantity = (mealId, foodId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFood(mealId, foodId);
      return;
    }

    setMeals(prevMeals => 
      prevMeals.map(meal => 
        meal.id === mealId 
          ? {
              ...meal,
              foods: meal.foods.map(food => 
                food.id === foodId 
                  ? { ...food, quantity: newQuantity }
                  : food
              ),
              calories: meal.foods
                .map(food => 
                  food.id === foodId 
                    ? { ...food, quantity: newQuantity }
                    : food
                )
                .reduce((sum, food) => sum + (food.calories * food.quantity), 0)
            }
          : meal
      )
    );
    
    updateTotalCalories();
  };

  const updateTotalCalories = () => {
    const total = meals.reduce((sum, meal) => 
      sum + meal.foods.reduce((mealSum, food) => 
        mealSum + (food.calories * food.quantity), 0
      ), 0
    );
    setConsumed(total);
  };

  const addNewMeal = () => {
    const mealNames = ['Snack', 'Pre-workout', 'Post-workout', 'Brunch', 'Tea Time'];
    const randomName = mealNames[Math.floor(Math.random() * mealNames.length)];
    
    const newMeal = {
      id: meals.length + 1,
      name: randomName,
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }),
      calories: 0,
      foods: [],
    };
    setMeals([...meals, newMeal]);
    Alert.alert('Success!', `${randomName} meal added!`);
  };

  const macros = [
    { name: 'Carbs', value: 180, goal: 250, unit: 'g', color: Colors.primary[500] },
    { name: 'Protein', value: 120, goal: 150, unit: 'g', color: Colors.secondary[600] },
    { name: 'Fat', value: 65, goal: 80, unit: 'g', color: Colors.warning },
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', { 
      day: 'numeric', 
      month: 'long',
      weekday: 'long' 
    });
  };

  const getCalorieProgress = () => {
    return Math.min((consumed / dailyGoal) * 100, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={Colors.secondary[900]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Nutrition Diary</Text>
          <TouchableOpacity>
            <Ionicons name="calendar-outline" size={24} color={Colors.secondary[900]} />
          </TouchableOpacity>
        </View>

        {/* Date */}
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
        </View>

        {/* Calorie Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.calorieHeader}>
            <Text style={styles.calorieTitle}>Daily Calories</Text>
            <Text style={styles.calorieCount}>{consumed} / {dailyGoal}</Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${getCalorieProgress()}%` }
                ]} 
              />
            </View>
            <Text style={styles.remainingText}>
              {dailyGoal - consumed} calories remaining
            </Text>
          </View>
        </View>

        {/* Macros */}
        <View style={styles.macrosCard}>
          <Text style={styles.sectionTitle}>Macronutrients</Text>
          <View style={styles.macrosContainer}>
            {macros.map((macro, index) => (
              <View key={index} style={styles.macroItem}>
                <View style={[styles.macroIndicator, { backgroundColor: macro.color }]} />
                <View style={styles.macroInfo}>
                  <Text style={styles.macroName}>{macro.name}</Text>
                  <Text style={styles.macroValue}>
                    {macro.value}/{macro.goal} {macro.unit}
                  </Text>
                </View>
                <View style={styles.macroProgress}>
                  <View style={styles.macroProgressBar}>
                    <View 
                      style={[
                        styles.macroProgressFill,
                        { 
                          width: `${Math.min((macro.value / macro.goal) * 100, 100)}%`,
                          backgroundColor: macro.color
                        }
                      ]} 
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Meals */}
        <View style={styles.mealsSection}>
          <Text style={styles.sectionTitle}>Today's Meals</Text>
          
          {meals.map((meal) => (
            <View key={meal.id} style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <View>
                  <Text style={styles.mealName}>{meal.name}</Text>
                  <Text style={styles.mealTime}>{meal.time}</Text>
                </View>
                <View style={styles.mealCalories}>
                  <Text style={styles.mealCaloriesText}>{meal.calories} kcal</Text>
                </View>
              </View>
              
              <View style={styles.foodsList}>
                {meal.foods.map((food) => (
                  <View key={food.id} style={styles.foodItem}>
                    <View style={styles.foodInfo}>
                      <Text style={styles.foodName}>{food.name}</Text>
                      <Text style={styles.foodCalories}>{food.calories * food.quantity} kcal</Text>
                    </View>
                    <View style={styles.quantityControls}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateFoodQuantity(meal.id, food.id, food.quantity - 1)}
                      >
                        <Ionicons name="remove" size={16} color={Colors.primary[600]} />
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{food.quantity}</Text>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateFoodQuantity(meal.id, food.id, food.quantity + 1)}
                      >
                        <Ionicons name="add" size={16} color={Colors.primary[600]} />
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={() => removeFood(meal.id, food.id)}
                      >
                        <Ionicons name="trash-outline" size={16} color={Colors.error} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
              
              <TouchableOpacity 
                style={styles.addFoodButton}
                onPress={() => navigation.navigate('NutritionFoods', { targetMealId: meal.id })}
              >
                <Ionicons name="add" size={20} color={Colors.primary[600]} />
                <Text style={styles.addFoodText}>Add Food</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Add Meal Button */}
        <TouchableOpacity style={styles.addMealButton} onPress={addNewMeal}>
          <Ionicons name="add-circle" size={24} color={Colors.primary[600]} />
          <Text style={styles.addMealText}>Add New Meal</Text>
        </TouchableOpacity>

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
  dateContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  dateText: {
    fontSize: FontSizes.base,
    color: Colors.secondary[600],
    textAlign: 'center',
  },
  summaryCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  calorieHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  calorieTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  calorieCount: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.primary[600],
  },
  progressBarContainer: {
    gap: Spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.secondary[200],
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary[500],
    borderRadius: BorderRadius.sm,
  },
  remainingText: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
    textAlign: 'center',
  },
  macrosCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
    marginBottom: Spacing.md,
  },
  macrosContainer: {
    gap: Spacing.md,
  },
  macroItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  macroIndicator: {
    width: 12,
    height: 12,
    borderRadius: BorderRadius.full,
  },
  macroInfo: {
    flex: 1,
  },
  macroName: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.secondary[900],
  },
  macroValue: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
  },
  macroProgress: {
    flex: 1,
  },
  macroProgressBar: {
    height: 6,
    backgroundColor: Colors.secondary[200],
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  macroProgressFill: {
    height: '100%',
    borderRadius: BorderRadius.sm,
  },
  mealsSection: {
    paddingHorizontal: Spacing.lg,
  },
  mealCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  mealName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.secondary[900],
  },
  mealTime: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[600],
  },
  mealCalories: {
    backgroundColor: Colors.primary[100],
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  mealCaloriesText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.primary[700],
  },
  foodsList: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.secondary[100],
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: FontSizes.sm,
    color: Colors.secondary[700],
    marginBottom: Spacing.xs,
  },
  foodCalories: {
    fontSize: FontSizes.xs,
    color: Colors.secondary[600],
    fontWeight: '500',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary[900],
    minWidth: 20,
    textAlign: 'center',
  },
  deleteButton: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.error + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  addFoodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primary[300],
    borderRadius: BorderRadius.md,
    borderStyle: 'dashed',
    gap: Spacing.xs,
  },
  addFoodText: {
    fontSize: FontSizes.sm,
    color: Colors.primary[600],
    fontWeight: '500',
  },
  addMealButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.primary[300],
    borderRadius: BorderRadius.xl,
    borderStyle: 'dashed',
    gap: Spacing.sm,
  },
  addMealText: {
    fontSize: FontSizes.base,
    color: Colors.primary[600],
    fontWeight: '600',
  },
  bottomSpace: {
    height: 100,
  },
});
