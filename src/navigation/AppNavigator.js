import React from 'react';
import { useTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import FeedScreen from '../screens/FeedScreen';
import ProfileScreen from '../screens/ProfileScreen';
import StoryScreen from '../screens/StoryScreen';
import BottomNavbar from '../components/BottomNavbar';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Placeholder screens for Search, Reels, Shop
const PlaceholderScreen = ({ name }) => {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
      <Text style={{ color: colors.text, fontSize: 20 }}>{name}</Text>
    </View>
  );
};

const SearchPlaceholder = () => {
  const { t } = useTranslation();
  return <PlaceholderScreen name={t('tabs.search')} />;
};

const ReelsPlaceholder = () => {
  const { t } = useTranslation();
  return <PlaceholderScreen name={t('tabs.reels')} />;
};

const ShopPlaceholder = () => {
  const { t } = useTranslation();
  return <PlaceholderScreen name={t('tabs.shop')} />;
};

const TabNavigator = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      tabBar={(props) => <BottomNavbar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={FeedScreen} options={{ title: t('tabs.home') }} />
      <Tab.Screen name="Search" component={SearchPlaceholder} options={{ title: t('tabs.search') }} />
      <Tab.Screen name="Reels" component={ReelsPlaceholder} options={{ title: t('tabs.reels') }} />
      <Tab.Screen name="Shop" component={ShopPlaceholder} options={{ title: t('tabs.shop') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t('tabs.profile') }} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen
        name="Story"
        component={StoryScreen}
        options={{
          presentation: 'fullScreenModal',
          animation: 'fade'
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
