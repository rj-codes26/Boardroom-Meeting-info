import { CssBaseline, ThemeProvider } from '@mui/material';
import { useRoutes } from 'react-router-dom';
import Router from './routes/Router';
import { baselightTheme } from "./theme/DefaultColors";
import {jsx as _jsx} from 'react/jsx-runtime';

function App() {
  const routing = useRoutes(Router);
  const theme = baselightTheme;
  const React = require('react');
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {routing}

    </ThemeProvider>
  );
}

export default App;
