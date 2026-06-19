/**
 * Coffee Theme with Dark / Light Mode Support
 */

export const getTheme = (dark) => ({
  // Backgrounds
  bg: dark ? "#1F150C" : "#F5F1EB",
  card: dark ? "#412D15" : "#FFFFFF",
  card2: dark ? "#52381C" : "#EEE6DA",
  inputBg: dark ? "#5C4021" : "#FFFFFF",

  // Borders
  border: dark ? "#8A7556" : "#412D15",

  // Text
  text: dark ? "#F5F1EB" : "#1F150C",
  subText: dark ? "#D8CBB7" : "#412D15",
  mutedText: dark ? "#B8A48C" : "#6B5B4A",

  // Brand Colors
  primary: dark ? "#8A7556" : "#1F150C",
  secondary: dark ? "#B89A72" : "#412D15",

  // Accent Colors
  accent: dark ? "#B89A72" : "#8A7556",
  accentLt: dark ? "#D8CBB7" : "#CBB79A",

  // Semantic Colors
  success: dark ? "#7FA37F" : "#A7C4A0",
  warning: dark ? "#D6B17A" : "#C89B5A",
  danger: dark ? "#C76B6B" : "#A94442",

  // Buttons
  buttonPrimary: dark ? "#8A7556" : "#1F150C",
  buttonSecondary: dark ? "#B89A72" : "#412D15",
  buttonText: "#FFFFFF",

  // Status
  pending: dark ? "#D6B17A" : "#E4C28B",
  completed: dark ? "#7FA37F" : "#A7C4A0",
  active: dark ? "#B89A72" : "#1F150C",

  // Shadows
  shadow: dark
    ? "rgba(0,0,0,0.35)"
    : "rgba(31,21,12,0.15)",

  // Gradient
  gradient: dark
    ? [
        "#1F150C",
        "#2B1E12",
        "#412D15",
        "#5C4021",
      ]
    : [
        "#FFFFFF",
        "#F5F1EB",
        "#EEE6DA",
        "#DCCDB8",
      ],
});