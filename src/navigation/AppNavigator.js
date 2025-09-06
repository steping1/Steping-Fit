import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';

// Screens
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeDashboardScreen from '../screens/HomeDashboardScreen';
import WorkoutProgramsScreen from '../screens/WorkoutProgramsScreen';
import WorkoutCalendarScreen from '../screens/WorkoutCalendarScreen';
import WorkoutHistoryScreen from '../screens/WorkoutHistoryScreen';
import WorkoutPlayerScreen from '../screens/WorkoutPlayerScreen';
import NutritionDiaryScreen from '../screens/NutritionDiaryScreen';
import NutritionFoodsScreen from '../screens/NutritionFoodsScreen';
import NutritionMealPlansScreen from '../screens/NutritionMealPlansScreen';
import TrainersScreen from '../screens/TrainersScreen';
import TrainerProfileScreen from '../screens/TrainerProfileScreen';
import TrainerBookingScreen from '../screens/TrainerBookingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import GymFacilitiesScreen from '../screens/GymFacilitiesScreen';
import GymMapScreen from '../screens/GymMapScreen';
import MembershipScreen from '../screens/MembershipScreen';
import QRCheckInScreen from '../screens/QRCheckInScreen';
import ProgressAnalyticsScreen from '../screens/ProgressAnalyticsScreen';
import GoalSelectionScreen from '../screens/GoalSelectionScreen';
import ExperienceLevelScreen from '../screens/ExperienceLevelScreen';
import EquipmentAccessScreen from '../screens/EquipmentAccessScreen';
import DietaryPreferencesScreen from '../screens/DietaryPreferencesScreen';
import HealthDataSyncScreen from '../screens/HealthDataSyncScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Workouts') {
            iconName = focused ? 'fitness' : 'fitness-outline';
          } else if (route.name === 'Nutrition') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'Trainers') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary[500],
        tabBarInactiveTintColor: Colors.secondary[500],
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.secondary[200],
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Workouts" component={WorkoutStackNavigator} />
      <Tab.Screen name="Nutrition" component={NutritionStackNavigator} />
      <Tab.Screen name="Trainers" component={TrainerStackNavigator} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}

// Home Stack
function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeDashboard" component={HomeDashboardScreen} />
      <Stack.Screen name="WorkoutPlayer" component={WorkoutPlayerScreen} />
      <Stack.Screen name="GymFacilities" component={GymFacilitiesScreen} />
      <Stack.Screen name="GymMap" component={GymMapScreen} />
      <Stack.Screen name="QRCheckIn" component={QRCheckInScreen} />
      <Stack.Screen name="ProgressAnalytics" component={ProgressAnalyticsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="WorkoutHistory" component={WorkoutHistoryScreen} />
      <Stack.Screen name="Membership" component={MembershipScreen} />
      <Stack.Screen name="HealthDataSync" component={HealthDataSyncScreen} />
    </Stack.Navigator>
  );
}

// Workout Stack
function WorkoutStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="WorkoutPrograms" component={WorkoutProgramsScreen} />
      <Stack.Screen name="WorkoutCalendar" component={WorkoutCalendarScreen} />
      <Stack.Screen name="WorkoutHistory" component={WorkoutHistoryScreen} />
      <Stack.Screen name="WorkoutPlayer" component={WorkoutPlayerScreen} />
    </Stack.Navigator>
  );
}

// Nutrition Stack
function NutritionStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="NutritionDiary" component={NutritionDiaryScreen} />
      <Stack.Screen name="NutritionFoods" component={NutritionFoodsScreen} />
      <Stack.Screen name="NutritionMealPlans" component={NutritionMealPlansScreen} />
    </Stack.Navigator>
  );
}

// Trainer Stack
function TrainerStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="TrainersList" component={TrainersScreen} />
      <Stack.Screen name="TrainerProfile" component={TrainerProfileScreen} />
      <Stack.Screen name="TrainerBooking" component={TrainerBookingScreen} />
    </Stack.Navigator>
  );
}

// Profile Stack
function ProfileStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Membership" component={MembershipScreen} />
    </Stack.Navigator>
  );
}

// Main App Navigator
export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="GoalSelection" component={GoalSelectionScreen} />
      <Stack.Screen name="ExperienceLevel" component={ExperienceLevelScreen} />
      <Stack.Screen name="EquipmentAccess" component={EquipmentAccessScreen} />
      <Stack.Screen name="DietaryPreferences" component={DietaryPreferencesScreen} />
      <Stack.Screen name="HealthDataSync" component={HealthDataSyncScreen} />
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    </Stack.Navigator>
  );
}
