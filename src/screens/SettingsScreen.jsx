import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();

  const SettingItem = ({ icon, title, color = colors.text }) => (
    <TouchableOpacity style={styles.item}>
      <View style={styles.itemLeft}>
        <Ionicons name={icon} size={24} color={color} />
        <Text style={[styles.itemTitle, { color }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.text + '40'} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <SettingItem icon="person-add-outline" title="Follow and invite friends" />
          <SettingItem icon="notifications-outline" title="Notifications" />
          <SettingItem icon="lock-closed-outline" title="Privacy" />
          <SettingItem icon="shield-checkmark-outline" title="Security" />
          <SettingItem icon="megaphone-outline" title="Ads" />
          <SettingItem icon="person-outline" title="Account" />
          <SettingItem icon="help-circle-outline" title="Help" />
          <SettingItem icon="information-circle-outline" title="About" />
        </View>

        <View style={[styles.section, { borderTopWidth: 0.5, borderTopColor: colors.border, marginTop: 10 }]}>
          <TouchableOpacity style={styles.loginSection}>
            <Text style={styles.blueText}>Add or switch accounts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.loginSection}>
            <Text style={styles.redText}>Log out</Text>
          </TouchableOpacity>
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
  section: {
    paddingVertical: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 16,
    marginLeft: 15,
  },
  loginSection: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  blueText: {
    color: '#0095f6',
    fontSize: 16,
    fontWeight: '600',
  },
  redText: {
    color: '#ff3b30',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;
