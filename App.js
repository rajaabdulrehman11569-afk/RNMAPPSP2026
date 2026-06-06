// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { enableScreens } from 'react-native-screens';




// enableScreens();

// import HomeScreen from './screens/HomeScreen';
// import SignupScreen from './screens/SignupScreen';
// import LoginScreen from './screens/LoginScreen';
// import DashboardScreen from './screens/DashboardScreen';
// import AddIncomeScreen from './screens/AddIncomeScreen';
// import AddExpenseScreen from './screens/AddExpenseScreen';
// import IncomeListScreen from './screens/IncomeListScreen';
// import ExpenseListScreen from './screens/ExpenseListScreen';
// import ReportsScreen from './screens/ReportsScreen';
// import AddFamilyMemberScreen from './screens/AddFamilyMemberScreen';

// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Signup" component={SignupScreen} />
//         <Stack.Screen name="Dashboard" component={DashboardScreen} />
//         <Stack.Screen name="Reports" component={ReportsScreen} />
//         <Stack.Screen name="AddFamilyMember" component={AddFamilyMemberScreen} />
//         <Stack.Screen name="LogIn" component={LoginScreen} />
//         <Stack.Screen name="AddIncome" component={AddIncomeScreen} />
//         <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
//         <Stack.Screen name="IncomeList" component={IncomeListScreen} />
//         <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
        
        
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen        from './screens/HomeScreen';
import AddGardenScreen   from './screens/AddGardenScreen';
import AddFlowerScreen   from './screens/AddFlowerScreen';
import AddGardenerScreen from './screens/AddGardenerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#f5f5f7' },
          headerTitleStyle: { fontWeight: '700', fontSize: 18, color: '#111' },
          headerTintColor: '#111',         // back arrow colour
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Flower Garden' }}
        />
        <Stack.Screen
          name="AddGarden"
          component={AddGardenScreen}
          options={{ title: 'Add Garden' }}
        />
        <Stack.Screen
          name="AddFlower"
          component={AddFlowerScreen}
          options={{ title: 'Add Flower' }}
        />
        <Stack.Screen
          name="AddGardener"
          component={AddGardenerScreen}
          options={{ title: 'Add Gardener' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
