import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useTheme, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import Avatar from './Avatar';
import { toggleLike } from '../state/feedSlice';

const { width } = Dimensions.get('window');

const PostCard = ({ id, username, avatar, image, likes, caption, comments, isLiked }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  const handleLikePress = () => {
    dispatch(toggleLike(id));
  };

  const handleCommentPress = () => {
    navigation.navigate('PostDetail', { postId: id });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerLeft} onPress={handleProfilePress}>
          <Avatar size={32} source={avatar} />
          <Text style={[styles.username, { color: colors.text }]}>{username}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => alert('Options')}>
          <Feather name="more-horizontal" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Image */}
      <TouchableOpacity activeOpacity={0.9} onLongPress={handleLikePress}>
        <Image source={{ uri: image }} style={styles.postImage} />
      </TouchableOpacity>

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.actionsLeft}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleLikePress}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={26}
              color={isLiked ? colors.notification : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleCommentPress}>
            <Ionicons name="chatbubble-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => alert('Share')}>
            <Ionicons name="paper-plane-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => alert('Save')}>
          <Ionicons name="bookmark-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <TouchableOpacity onPress={() => navigation.navigate('UsersList', { title: 'Likes', userIds: ['1', '2', '3'] })}>
          <Text style={[styles.likes, { color: colors.text }]}>
            {likes?.toLocaleString()} {t('feed.likes')}
          </Text>
        </TouchableOpacity>
        <View style={styles.captionContainer}>
          <Text style={[styles.captionUsername, { color: colors.text }]}>
            {username}{' '}
            <Text style={[styles.caption, { color: colors.text }]}>{caption}</Text>
          </Text>
        </View>
        <TouchableOpacity onPress={handleCommentPress}>
          <Text style={[styles.commentsCount, { color: colors.text + '80' }]}>
            {t('feed.viewComments')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontWeight: '600',
    marginLeft: 10,
    fontSize: 14,
  },
  postImage: {
    width: width,
    height: width,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  actionsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: 15,
  },
  content: {
    paddingHorizontal: 10,
  },
  likes: {
    fontWeight: '600',
    marginBottom: 5,
  },
  captionContainer: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  captionUsername: {
    fontWeight: '600',
  },
  caption: {
    fontWeight: '400',
  },
  commentsCount: {
    fontSize: 14,
    marginBottom: 5,
  },
});

export default PostCard;
