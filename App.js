import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { enableScreens } from 'react-native-screens';

enableScreens();

import HomeScreen from './screens/HomeScreen';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import AddIncomeScreen from './screens/AddIncomeScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import AddChildScreen from './screens/AddChildScreen';
import AddChildExpenseScreen from './screens/AddChildExpenseScreen';
import ChildrenExpenseListScreen from './screens/ChildrenExpenseListScreen';
import IncomeListScreen from './screens/IncomeListScreen';
import ExpenseListScreen from './screens/ExpenseListScreen';
import ReportsScreen from './screens/ReportsScreen';
import AddFamilyMemberScreen from './screens/AddFamilyMemberScreen';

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
        <Stack.Screen name="AddChildScreen" component={AddChildScreen} />
        <Stack.Screen name="AddChildExpense" component={AddChildExpenseScreen} />
        <Stack.Screen name="ChildrenExpenseListScreen" component={ChildrenExpenseListScreen} />
        <Stack.Screen name="IncomeList" component={IncomeListScreen} />
        <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}