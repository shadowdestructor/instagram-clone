import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { Ionicons, Feather } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import FollowButton from '../components/FollowButton';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const { currentUser } = useSelector((state) => state.user);
  const { posts } = useSelector((state) => state.feed);
  const { colors } = useTheme();
  const { t } = useTranslation();

  const renderStat = (label, count) => (
    <View style={styles.statItem}>
      <Text style={[styles.statCount, { color: colors.text }]}>{count}</Text>
      <Text style={[styles.statLabel, { color: colors.text }]}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.username, { color: colors.text }]}>{currentUser.username}</Text>
          <Ionicons name="chevron-down" size={16} color={colors.text} />
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerIcon}
            onPress={() => i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en')}
          >
            <Ionicons name="language" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => alert('Add post')}>
            <Feather name="plus-square" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => alert('Menu')}>
            <Ionicons name="menu-outline" size={30} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <Avatar size={80} source={currentUser.avatar} />
          <View style={styles.statsContainer}>
            {renderStat(t('profile.posts'), currentUser.posts)}
            {renderStat(t('profile.followers'), currentUser.followers)}
            {renderStat(t('profile.following'), currentUser.following)}
          </View>
        </View>

        <View style={styles.bioContainer}>
          <Text style={[styles.fullName, { color: colors.text }]}>{currentUser.fullName}</Text>
          <Text style={[styles.bio, { color: colors.text }]}>{currentUser.bio}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.editButton, { backgroundColor: colors.border }]}
            onPress={() => alert('Edit Profile')}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>{t('profile.editProfile')}</Text>
          </TouchableOpacity>
          <FollowButton isFollowing={true} />
        </View>

        {/* Post Grid */}
        <View style={styles.gridContainer}>
          {posts.map((post) => (
            <TouchableOpacity
              key={post.id}
              style={styles.gridItem}
              onPress={() => alert('Post clicked')}
            >
              <Image source={{ uri: post.image }} style={styles.gridImage} />
            </TouchableOpacity>
          ))}
          {/* Dummy placeholders for grid */}
          {[...Array(9)].map((_, i) => (
            <TouchableOpacity
              key={`dummy-${i}`}
              style={[styles.gridItem, { backgroundColor: colors.border }]}
              onPress={() => alert('Empty slot')}
            />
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
