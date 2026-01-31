import { colors } from "./colors";

export const darkTheme = {
  dark: true,
  colors: {
    background: colors.black,
    text: colors.white,
    secondaryText: colors.mediumGrey,
    border: colors.grey,
    primary: colors.primary,
    card: colors.black,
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
