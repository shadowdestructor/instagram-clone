import React, { useEffect } from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StoryViewer from '../components/StoryViewer';
import StoryControls from '../components/StoryControls';

const { width, height } = Dimensions.get('window');

const StoryScreen = ({ route, navigation }) => {
  const { story } = route.params;

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.goBack();
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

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
});

export default StoryScreen;
