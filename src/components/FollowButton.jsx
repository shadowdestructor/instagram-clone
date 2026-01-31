import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { colors as appColors } from '../theme/colors';

const FollowButton = ({ isFollowing: initialFollowing, onPress }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [isFollowing, setIsFollowing] = useState(initialFollowing);

  const handlePress = () => {
    setIsFollowing(!isFollowing);
    if (onPress) onPress();
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: isFollowing ? colors.border : appColors.primary,
        },
      ]}
      onPress={handlePress}
    >
      <Text
        style={[
          styles.text,
          {
            color: isFollowing ? colors.text : appColors.white,
          },
        ]}
      >
        {isFollowing ? t('profile.following_btn') : t('profile.follow')}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  text: {
    fontWeight: '600',
    fontSize: 14,
  },
});

export default FollowButton;
