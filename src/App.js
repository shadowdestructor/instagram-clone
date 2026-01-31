import React from 'react';
import { useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import { store } from './state/store';
import AppNavigator from './navigation/AppNavigator';
import { lightTheme } from './theme/lightTheme';
import { darkTheme } from './theme/darkTheme';
import './i18n';

const App = () => {
  const scheme = useColorScheme();

  return (
    <Provider store={store}>
      <NavigationIndependentTree>
        <NavigationContainer theme={scheme === 'dark' ? darkTheme : lightTheme}>
          <AppNavigator />
        </NavigationContainer>
      </NavigationIndependentTree>
    </Provider>
  );
};

export default App;
