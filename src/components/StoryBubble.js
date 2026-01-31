import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Avatar from './Avatar';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const StoryBubble = ({ username, avatar, isUser, onPress }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={() => alert(`Story options for ${username}`)}
      testID={`StoryBubble_${username}`}
    >
      <Avatar size={60} source={avatar} hasStory={!isUser} isUser={isUser} />
      <Text
        numberOfLines={1}
        style={[styles.username, { color: colors.text }]}
      >
        {isUser ? t('feed.yourStory') : username}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 70,
  },
  username: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default StoryBubble;
