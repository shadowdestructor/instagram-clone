import React, { useRef, useState } from 'react';
import { View, FlatList, StyleSheet, ScrollView, Text, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../components/PostCard';
import StoryBubble from '../components/StoryBubble';
import { addStory } from '../state/feedSlice';

const FeedScreen = ({ navigation }) => {
  const { posts, stories } = useSelector((state) => state.feed);
  const { colors } = useTheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const listRef = useRef(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const scrollToTop = () => {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const handleStoryPress = (item) => {
    if (item.isUser) {
      // Simulate adding a story
      const newStory = {
        id: Date.now().toString(),
        username: 'new_story',
        avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/200/200`,
      };
      dispatch(addStory(newStory));
      alert('Simulated: Added a new story!');
    } else {
      navigation.navigate('Story', { story: item });
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, { borderBottomColor: colors.border }]}>
      <TouchableOpacity onPress={scrollToTop}>
        <Text style={[styles.logo, { color: colors.text }]}>{t('feed.title')}</Text>
      </TouchableOpacity>
      <View style={{ flex: 1 }} />
      <View style={styles.headerIcons}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="heart-outline" size={26} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('DirectMessages')}>
          <Ionicons name="chatbubble-ellipses-outline" size={26} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStories = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.storiesContainer, { borderBottomColor: colors.border }]}
    >
      {stories.map((item) => (
        <StoryBubble
          key={item.id}
          username={item.username}
          avatar={item.avatar}
          isUser={item.isUser}
          onPress={() => handleStoryPress(item)}
        />
      ))}
    </ScrollView>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {renderHeader()}
      <FlatList
        ref={listRef}
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderStories}
        renderItem={({ item }) => (
          <PostCard
            id={item.id}
            username={item.username}
            avatar={item.avatar}
            image={item.image}
            likes={item.likes}
            caption={item.caption}
            comments={item.comments.length}
            isLiked={item.isLiked}
          />
        )}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.text} />
        }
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    borderBottomWidth: 0.5,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 20,
  },
  storiesContainer: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
  },
});

export default FeedScreen;
