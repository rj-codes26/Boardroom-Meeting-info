/* eslint-disable react/display-name */
import React from "react";
import { CssBaseline, ThemeProvider } from '@mui/material';
import { useRoutes } from 'react-router-dom';
import Router from './routes/Router';
import { baselightTheme } from "./theme/DefaultColors";
// import {jsx as _jsx} from 'react/jsx-runtime';
import { AuthProvider } from "./Context";

function App() {
  const routing = useRoutes(Router);
  const theme = baselightTheme;
 
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
      {routing}
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
