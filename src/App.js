import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  NavigationIndependentTree,
} from "@react-navigation/native";
import { useColorScheme } from "react-native";
import { Provider } from "react-redux";
import "./i18n";
import AppNavigator from "./navigation/AppNavigator";
import { store } from "./state/store";
import { colors } from "./theme/colors";

const customLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.white,
    text: colors.black,
    primary: colors.primary,
    card: colors.white,
    border: colors.lightGrey,
    notification: colors.red,
  },
};

const customDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.black,
    text: colors.white,
    primary: colors.primary,
    card: colors.black,
    border: colors.grey,
    notification: colors.red,
  },
};

const App = () => {
  const scheme = useColorScheme();

  return (
    <Provider store={store}>
      <NavigationIndependentTree>
        <NavigationContainer
          theme={scheme === "dark" ? customDarkTheme : customLightTheme}
        >
          <AppNavigator />
        </NavigationContainer>
      </NavigationIndependentTree>
    </Provider>
  );
};

export default App;
