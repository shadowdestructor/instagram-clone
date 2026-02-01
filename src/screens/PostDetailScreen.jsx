import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../components/PostCard';
import Avatar from '../components/Avatar';
import { addComment } from '../state/feedSlice';

const PostDetailScreen = ({ route, navigation }) => {
  const { postId } = route.params;
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const post = useSelector((state) => state.feed.posts.find(p => p.id === postId));
  const { currentUser } = useSelector((state) => state.user);
  const [commentText, setCommentText] = useState('');

  if (!post) return null;

  const handleAddComment = () => {
    if (commentText.trim()) {
      dispatch(addComment({
        postId: post.id,
        comment: {
          username: currentUser.username,
          text: commentText
        }
      }));
      setCommentText('');
    }
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentItem}>
      <Avatar size={30} source={`https://i.pravatar.cc/150?u=${item.username}`} />
      <View style={styles.commentContent}>
        <Text style={[styles.commentText, { color: colors.text }]}>
          <Text style={styles.boldText}>{item.username}</Text> {item.text}
        </Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="heart-outline" size={12} color={colors.text} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Comments</Text>
        <View style={{ width: 28 }} />
      </View>

      <FlatList
        data={post.comments}
        keyExtractor={(item) => item.id}
        renderItem={renderComment}
        ListHeaderComponent={() => (
          <PostCard
            username={post.username}
            avatar={post.avatar}
            image={post.image}
            likes={post.likes}
            caption={post.caption}
            comments={post.comments.length}
            isLiked={post.isLiked}
            id={post.id}
          />
        )}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={[styles.inputContainer, { borderTopColor: colors.border, backgroundColor: colors.background }]}>
          <Avatar size={35} source={currentUser.avatar} />
          <TextInput
            placeholder="Add a comment..."
            placeholderTextColor={colors.text + '80'}
            style={[styles.input, { color: colors.text }]}
            value={commentText}
            onChangeText={setCommentText}
          />
          <TouchableOpacity onPress={handleAddComment} disabled={!commentText.trim()}>
            <Text style={[styles.postButton, { color: commentText.trim() ? '#0095f6' : '#0095f680' }]}>Post</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  commentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  commentContent: {
    flex: 1,
    marginLeft: 10,
  },
  commentText: {
    fontSize: 14,
  },
  boldText: {
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 0.5,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 14,
  },
  postButton: {
    fontWeight: 'bold',
  },
});

export default PostDetailScreen;
