import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#FF8A7A' },
    background: { default: '#FFF7F5', paper: '#FFFFFF' },
    text: { primary: '#3D3A3A' }
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 20, textTransform: 'none' } } },
    MuiTextField: { styleOverrides: { root: { borderRadius: 14 } } }
  }
});

export default theme;
