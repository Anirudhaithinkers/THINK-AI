import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    allVariants: {
      margin: 0,
      padding: 0,
      lineHeight: "inherit",
    },
  },
  palette: {
    mode: "light",
    primary: {
      main: "#18181b",
    },
    text: {
      primary: "#09090b",
      secondary: "#52525b",
    },
    divider: "#e4e4e7",
  },
  components: {
    MuiStack: {
      defaultProps: {
        spacing: 0,
        useFlexGap: false,
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          margin: 0,
          fontSize: "inherit",
          fontWeight: "inherit",
          lineHeight: "inherit",
          letterSpacing: "inherit",
          color: "inherit",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          minWidth: "unset",
          padding: 0,
          lineHeight: "inherit",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          padding: 0,
          borderRadius: "inherit",
          "&:hover": {
            backgroundColor: "transparent",
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "inherit",
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          backgroundColor: "#e4e4e7",
        },
        bar: {
          borderRadius: 9999,
          backgroundColor: "#18181b",
        },
      },
    },
  },
});

export default theme;
