import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@react-navigation/native';
import { colors } from '../theme/colors';

const Avatar = ({ size = 40, source, hasStory = false, isUser = false }) => {
  const { colors: themeColors } = useTheme();
  const containerSize = size + 8;
  const innerBorderSize = size + 4;

  if (hasStory) {
    return (
      <LinearGradient
        colors={colors.storyBorder}
        style={[
          styles.gradient,
          { width: containerSize, height: containerSize, borderRadius: containerSize / 2 },
        ]}
      >
        <View
          style={[
            styles.innerBorder,
            {
              width: innerBorderSize,
              height: innerBorderSize,
              borderRadius: innerBorderSize / 2,
              backgroundColor: themeColors.background
            },
          ]}
        >
          <Image
            source={{ uri: source }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
          />
        </View>
      </LinearGradient>
    );
  }

  return (
    <View style={{ width: size, height: size }}>
      <Image
        source={{ uri: source }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
      {isUser && <View style={styles.plusIcon} />}
    </View>
  );
};

const styles = StyleSheet.create({
  gradient: {
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerBorder: {
    backgroundColor: 'white',
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: 'white', // This is standard Instagram blue plus icon with white border
  },
});

export default Avatar;
