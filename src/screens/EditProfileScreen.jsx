import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { updateProfile } from '../state/userSlice';
import Avatar from '../components/Avatar';

const EditProfileScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio);

  const handleSave = () => {
    dispatch(updateProfile({ fullName, username, bio }));
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={30} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{t('profile.editProfile')}</Text>
        <TouchableOpacity onPress={handleSave}>
          <Ionicons name="checkmark" size={30} color="#0095f6" />
        </TouchableOpacity>
      </View>

      <View style={styles.avatarContainer}>
        <Avatar size={80} source={currentUser.avatar} />
        <TouchableOpacity>
          <Text style={styles.changePhotoText}>Change Profile Photo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text + '80' }]}>Name</Text>
          <TextInput
            style={[styles.input, { color: colors.text, borderBottomColor: colors.border }]}
            value={fullName}
            onChangeText={setFullName}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text + '80' }]}>Username</Text>
          <TextInput
            style={[styles.input, { color: colors.text, borderBottomColor: colors.border }]}
            value={username}
            onChangeText={setUsername}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text + '80' }]}>Bio</Text>
          <TextInput
            style={[styles.input, { color: colors.text, borderBottomColor: colors.border }]}
            value={bio}
            onChangeText={setBio}
            multiline
          />
        </View>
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
  avatarContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  changePhotoText: {
    color: '#0095f6',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  form: {
    paddingHorizontal: 15,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    marginBottom: 5,
  },
  input: {
    fontSize: 16,
    paddingVertical: 5,
    borderBottomWidth: 0.5,
  },
});

export default EditProfileScreen;
