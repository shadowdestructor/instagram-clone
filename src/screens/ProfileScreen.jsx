import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { useTheme, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { Ionicons, Feather } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ route }) => {
  const { userId } = route.params || {};
  const { currentUser, users } = useSelector((state) => state.user);
  const { posts } = useSelector((state) => state.feed);
  const { colors } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();

  const user = userId ? users.find(u => u.id === userId) || currentUser : currentUser;
  const isCurrentUser = user.id === currentUser.id;

  const userPosts = posts.filter(p => p.username === user.username);

  const renderStat = (label, count, onPress) => (
    <TouchableOpacity style={styles.statItem} onPress={onPress} disabled={!onPress}>
      <Text style={[styles.statCount, { color: colors.text }]}>{count}</Text>
      <Text style={[styles.statLabel, { color: colors.text }]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {!isCurrentUser && (
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 15 }}>
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
          )}
          <Text style={[styles.username, { color: colors.text }]}>{user.username}</Text>
          <Ionicons name="chevron-down" size={16} color={colors.text} />
        </View>
        <View style={styles.headerRight}>
          {isCurrentUser && (
            <>
              <TouchableOpacity
                style={styles.headerIcon}
                onPress={() => i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en')}
              >
                <Ionicons name="language" size={24} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerIcon} onPress={() => alert('Add post')}>
                <Feather name="plus-square" size={24} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerIcon} onPress={() => navigation.navigate('Settings')}>
                <Ionicons name="menu-outline" size={30} color={colors.text} />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <Avatar size={80} source={user.avatar} />
          <View style={styles.statsContainer}>
            {renderStat(t('profile.posts'), user.posts || userPosts.length)}
            {renderStat(t('profile.followers'), user.followers, () => navigation.navigate('UsersList', { title: t('profile.followers'), userIds: ['2', '3'] }))}
            {renderStat(t('profile.following'), user.following, () => navigation.navigate('UsersList', { title: t('profile.following'), userIds: ['1', '2'] }))}
          </View>
        </View>

        <View style={styles.bioContainer}>
          <Text style={[styles.fullName, { color: colors.text }]}>{user.fullName}</Text>
          <Text style={[styles.bio, { color: colors.text }]}>{user.bio}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          {isCurrentUser ? (
            <TouchableOpacity
              style={[styles.editButton, { backgroundColor: colors.border }]}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <Text style={[styles.buttonText, { color: colors.text }]}>{t('profile.editProfile')}</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={[styles.editButton, { backgroundColor: colors.primary }]}>
                <Text style={[styles.buttonText, { color: 'white' }]}>{t('profile.follow')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.editButton, { backgroundColor: colors.border }]}>
                <Text style={[styles.buttonText, { color: colors.text }]}>Message</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Post Grid */}
        <View style={styles.gridContainer}>
          {userPosts.map((post) => (
            <TouchableOpacity
              key={post.id}
              style={styles.gridItem}
              onPress={() => navigation.navigate('PostDetail', { postId: post.id })}
            >
              <Image source={{ uri: post.image }} style={styles.gridImage} />
            </TouchableOpacity>
          ))}
          {/* Dummy placeholders for grid */}
          {[...Array(6)].map((_, i) => (
            <TouchableOpacity
              key={`dummy-${i}`}
              style={[styles.gridItem, { backgroundColor: colors.border }]}
            >
               <Image source={{ uri: `https://picsum.photos/id/${i+50}/400/400` }} style={styles.gridImage} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    marginRight: 5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginLeft: 20,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  statsContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginLeft: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statCount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 13,
  },
  bioContainer: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  fullName: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  bio: {
    fontSize: 14,
    lineHeight: 18,
  },
  buttonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 20,
    gap: 10,
  },
  editButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: '600',
    fontSize: 14,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: width / 3,
    height: width / 3,
    borderWidth: 0.5,
    borderColor: 'white',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
});

export default ProfileScreen;
