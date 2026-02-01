import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import Avatar from '../components/Avatar';

const { width } = Dimensions.get('window');

const SearchScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { posts } = useSelector((state) => state.feed);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredUsers = [
    { id: '1', username: 'jules_coder', fullName: 'Jules Coder', avatar: 'https://i.pravatar.cc/150?u=jules' },
    { id: '2', username: 'traveler', fullName: 'World Traveler', avatar: 'https://i.pravatar.cc/150?u=traveler' },
    { id: '3', username: 'tech_guru', fullName: 'Tech Guru', avatar: 'https://i.pravatar.cc/150?u=tech' },
  ].filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderGridItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.gridImage} />
      {item.id === '1' && (
        <View style={styles.reelIcon}>
          <Ionicons name="play" size={16} color="white" />
        </View>
      )}
    </TouchableOpacity>
  );

  const renderUserItem = ({ item }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => navigation.navigate('Profile', { userId: item.id })}
    >
      <Avatar size={50} source={item.avatar} />
      <View style={styles.userInfo}>
        <Text style={[styles.username, { color: colors.text }]}>{item.username}</Text>
        <Text style={[styles.fullName, { color: colors.text + '80' }]}>{item.fullName}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.searchBarContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.text} style={styles.searchIcon} />
          <TextInput
            placeholder={t('tabs.search')}
            placeholderTextColor={colors.text + '80'}
            style={[styles.input, { color: colors.text }]}
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setIsSearching(text.length > 0);
            }}
            onFocus={() => setIsSearching(searchQuery.length > 0)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => {
              setSearchQuery('');
              setIsSearching(false);
            }}>
              <Ionicons name="close-circle" size={20} color={colors.text + '80'} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {isSearching ? (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          renderItem={renderUserItem}
        />
      ) : (
        <FlatList
          data={[...posts, ...posts, ...posts]} // Mocking a larger grid
          keyExtractor={(item, index) => index.toString()}
          numColumns={3}
          renderItem={renderGridItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBarContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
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
  reelIcon: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  userInfo: {
    marginLeft: 15,
  },
  username: {
    fontWeight: '600',
    fontSize: 14,
  },
  fullName: {
    fontSize: 14,
  },
});

export default SearchScreen;
