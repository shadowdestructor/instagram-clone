import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation } from '@react-navigation/native';
import { Ionicons, Feather } from '@expo/vector-icons';
import Avatar from '../components/Avatar';

const mockChats = [
  { id: '1', username: 'traveler', lastMessage: 'That photo is amazing! Where was it?', time: '2h', avatar: 'https://i.pravatar.cc/150?u=traveler', unread: true },
  { id: '2', username: 'tech_guru', lastMessage: 'Did you see the latest Expo update?', time: '5h', avatar: 'https://i.pravatar.cc/150?u=tech', unread: false },
  { id: '3', username: 'foodie', lastMessage: 'Let\'s grab lunch tomorrow!', time: '1d', avatar: 'https://i.pravatar.cc/150?u=food', unread: false },
];

const DirectMessagesScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();

  const renderChatItem = ({ item }) => (
    <TouchableOpacity style={styles.chatItem}>
      <Avatar size={55} source={item.avatar} />
      <View style={styles.chatInfo}>
        <Text style={[styles.username, { color: colors.text }]}>{item.username}</Text>
        <Text
          style={[styles.lastMessage, { color: item.unread ? colors.text : colors.text + '80', fontWeight: item.unread ? '600' : '400' }]}
          numberOfLines={1}
        >
          {item.lastMessage} • {item.time}
        </Text>
      </View>
      <TouchableOpacity>
        <Feather name="camera" size={24} color={colors.text + '80'} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>jules_coder</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="videocam-outline" size={28} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Feather name="edit" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.border }]}>
          <Ionicons name="search" size={18} color={colors.text + '80'} />
          <TextInput
            placeholder="Search"
            placeholderTextColor={colors.text + '80'}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>
      </View>

      <FlatList
        data={mockChats}
        keyExtractor={(item) => item.id}
        renderItem={renderChatItem}
        ListHeaderComponent={() => (
          <View style={styles.messagesTitleContainer}>
            <Text style={[styles.messagesTitle, { color: colors.text }]}>Messages</Text>
            <TouchableOpacity>
              <Text style={styles.requestsText}>Requests</Text>
            </TouchableOpacity>
          </View>
        )}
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
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginLeft: 20,
  },
  searchContainer: {
    padding: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 36,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  messagesTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  messagesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  requestsText: {
    color: '#0095f6',
    fontWeight: '600',
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  chatInfo: {
    flex: 1,
    marginLeft: 15,
  },
  username: {
    fontSize: 15,
    fontWeight: '500',
  },
  lastMessage: {
    fontSize: 14,
    marginTop: 2,
  },
});

export default DirectMessagesScreen;
