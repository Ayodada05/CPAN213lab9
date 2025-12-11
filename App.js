import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
// Import your screens
import NotesScreen from './screens/NotesScreen';
import FavoritesScreen from './screens/FavouritesScreen';
import UserSettings from './screens/UserSettings';
const Tab = createBottomTabNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName = 'ellipse-outline';
            if (route.name === 'Notes') {
              iconName = 'document-text-outline';
            } else if (route.name === 'Favorites') {
              iconName = 'star-outline';
            } else if (route.name === 'Settings') {
              iconName = 'settings-outline';
            }
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#8e8e93',
        })}
      >
        <Tab.Screen
          name="Notes"
          component={NotesScreen}
          options={{ title: 'My Notes' }}
        />
        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{ title: 'Favorites' }}
        />
        <Tab.Screen
          name="Settings"
          component={UserSettings}
          options={{ title: 'Settings' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
export default App;
