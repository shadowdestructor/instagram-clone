import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import Avatar from './Avatar';
import { useSelector } from 'react-redux';

const BottomNavbar = ({ state, descriptors, navigation }) => {
  const { colors } = useTheme();
  const { currentUser } = useSelector((state) => state.user);

  return (
    <SafeAreaView style={{ backgroundColor: colors.background }} edges={['bottom']}>
      <View style={[styles.container, { borderTopColor: colors.border, backgroundColor: colors.background }]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            } else if (isFocused && route.name === 'Home') {
              // Optional: scroll to top if home is already focused
              navigation.emit({ type: 'tabPress', target: route.key });
            }
          };

          let iconName;
          if (route.name === 'Home') {
            iconName = isFocused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = isFocused ? 'search' : 'search-outline';
          } else if (route.name === 'Reels') {
            iconName = isFocused ? 'play-circle' : 'play-circle-outline';
          } else if (route.name === 'Shop') {
            iconName = isFocused ? 'bag-handle' : 'bag-handle-outline';
          }

          if (route.name === 'Profile') {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.tabItem}
                accessibilityLabel="Profile Tab"
                testID="ProfileTab"
              >
                <View style={[
                  styles.avatarBorder,
                  { borderColor: isFocused ? colors.text : 'transparent' }
                ]}>
                  <Avatar size={24} source={currentUser.avatar} />
                </View>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
              accessibilityLabel={`${route.name} Tab`}
              testID={`${route.name}Tab`}
            >
              <Ionicons name={iconName} size={28} color={colors.text} />
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 50,
    borderTopWidth: 0.5,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBorder: {
    borderWidth: 1.5,
    borderRadius: 15,
    padding: 1,
  }
});

export default BottomNavbar;
