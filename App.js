import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { enableScreens } from 'react-native-screens';

enableScreens();

import HomeScreen from './screens/HomeScreen';
import SignupScreen from './screens/SignupScreen';
import DashboardScreen from './screens/DashboardScreen';
import LoginScreen from './screens/LoginScreen';
import AddIncomeScreen from './screens/AddIncomeScreen'; 
import AddExpenseScreen from './screens/AddExpenseScreen';
import AddFamilyMemberScreen from './screens/AddFamilyMemberScreen';
import ReportsScreen from './screens/ReportsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Reports" component={ReportsScreen} />
        <Stack.Screen name="AddFamilyMember" component={AddFamilyMemberScreen} />
        <Stack.Screen name="LogIn" component={LoginScreen} />
        <Stack.Screen name="AddIncome" component={AddIncomeScreen} />
        <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
        
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}