import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import { markAsRead } from '../state/notificationsSlice';

const NotificationsScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.notifications);

  const handleNotificationPress = (item) => {
    dispatch(markAsRead(item.id));
    if (item.postId) {
      navigation.navigate('PostDetail', { postId: item.postId });
    } else {
      navigation.navigate('Profile', { userId: item.userId });
    }
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity
      style={[styles.notificationItem, { backgroundColor: item.read ? 'transparent' : colors.primary + '10' }]}
      onPress={() => handleNotificationPress(item)}
    >
      <Avatar size={45} source={item.avatar} />
      <View style={styles.notificationContent}>
        <Text style={[styles.notificationText, { color: colors.text }]}>
          <Text style={styles.boldText}>{item.username}</Text>{' '}
          {item.type === 'like' && t('notifications.liked')}
          {item.type === 'follow' && t('notifications.startedFollowing')}
          {item.type === 'comment' && `${t('notifications.commented')} ${item.text}`}
          <Text style={[styles.timestamp, { color: colors.text + '80' }]}> {item.timestamp}</Text>
        </Text>
      </View>
      {item.type === 'follow' ? (
        <TouchableOpacity style={styles.followButton}>
          <Text style={styles.followButtonText}>{t('profile.follow')}</Text>
        </TouchableOpacity>
      ) : (
        <Image source={{ uri: 'https://picsum.photos/id/10/50/50' }} style={styles.postThumbnail} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{t('notifications.title')}</Text>
        <View style={{ width: 28 }} />
      </View>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 50,
    borderBottomWidth: 0.5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  listContent: {
    paddingVertical: 10,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  notificationContent: {
    flex: 1,
    marginHorizontal: 10,
  },
  notificationText: {
    fontSize: 14,
    lineHeight: 18,
  },
  boldText: {
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 12,
  },
  postThumbnail: {
    width: 45,
    height: 45,
    borderRadius: 5,
  },
  followButton: {
    backgroundColor: '#0095f6',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 5,
  },
  followButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default NotificationsScreen;
