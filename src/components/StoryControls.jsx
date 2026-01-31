import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const StoryControls = ({ username, avatar, onClose }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top || 40, paddingBottom: insets.bottom || 20 }]}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: avatar }} style={styles.avatar} />
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.time}>2h</Text>
        </View>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={30} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
          <TouchableOpacity style={styles.replyInput} onPress={() => alert('Reply')}>
          <Text style={styles.replyText}>Send message</Text>
        </TouchableOpacity>
          <TouchableOpacity onPress={() => alert('Like story')}>
          <Ionicons name="heart-outline" size={26} color="white" />
        </TouchableOpacity>
          <TouchableOpacity onPress={() => alert('Share story')}>
          <Ionicons name="paper-plane-outline" size={26} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  time: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  replyInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginRight: 15,
  },
  replyText: {
    color: 'white',
  },
});

export default StoryControls;
