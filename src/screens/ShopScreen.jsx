import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ShopScreen = () => {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Shop</Text>
        <View style={styles.icons}>
          <Ionicons name="calendar-outline" size={24} color={colors.text} style={styles.icon} />
          <Ionicons name="menu-outline" size={24} color={colors.text} style={styles.icon} />
        </View>
      </View>
      <View style={styles.content}>
        <Ionicons name="bag-handle-outline" size={100} color={colors.text + '40'} />
        <Text style={[styles.placeholderText, { color: colors.text + '80' }]}>Instagram Shop</Text>
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  icons: {
    flexDirection: 'row',
  },
  icon: {
    marginLeft: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    marginTop: 20,
  },
});

export default ShopScreen;
