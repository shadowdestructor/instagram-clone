import { colors } from "./colors";

export const lightTheme = {
  dark: false,
  colors: {
    background: colors.white,
    text: colors.black,
    secondaryText: colors.mediumGrey,
    border: colors.lightGrey,
    primary: colors.primary,
    card: colors.white,
    notification: colors.red,
  },
  fonts: {
    regular: {
      fontFamily: "System",
      fontWeight: "400",
    },
    medium: {
      fontFamily: "System",
      fontWeight: "500",
    },
    light: {
      fontFamily: "System",
      fontWeight: "300",
    },
    thin: {
      fontFamily: "System",
      fontWeight: "100",
    },
  },
};
