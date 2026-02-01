import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, Dimensions, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StoryViewer from '../components/StoryViewer';
import StoryControls from '../components/StoryControls';

const { width, height } = Dimensions.get('window');

const StoryScreen = ({ route, navigation }) => {
  const { story } = route.params;
  const [reply, setReply] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!reply) {
        navigation.goBack();
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [reply, navigation]);

  const handleSendReply = () => {
    alert(`Reply sent: ${reply}`);
    setReply('');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: story.avatar }}
        style={styles.backgroundBlur}
        blurRadius={50}
      />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.3)' }]} />

      <StoryViewer image={story.avatar} />

      <StoryControls
        username={story.username}
        avatar={story.avatar}
        onClose={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.replyContainer}
      >
        <TextInput
          style={styles.replyInput}
          placeholder="Send message"
          placeholderTextColor="white"
          value={reply}
          onChangeText={setReply}
        />
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="heart-outline" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton} onPress={handleSendReply}>
          <Ionicons name="paper-plane-outline" size={24} color="white" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  backgroundBlur: {
    ...StyleSheet.absoluteFillObject,
    width: width,
    height: height,
  },
  replyContainer: {
    position: 'absolute',
    bottom: 40,
    left: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  replyInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 20,
    color: 'white',
    marginRight: 10,
  },
  moreButton: {
    marginLeft: 10,
  }
});

export default StoryScreen;
