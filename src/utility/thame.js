// theme.js
import { createTheme } from '@mui/material/styles';

const whiteTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#1976d2',
        },
        text: {
            primary: '#ffffff',
        },
    },
    components: {
        // InputLabel
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: '#ffffff',
                    '&.Mui-focused': {
                        color: '#ffffff',
                    },
                },
            },
        },

        // Outlined Input (used in TextField, Select, etc.)
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    color: '#ffffff',
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '##C7C3C1',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#ffffff',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#ffffff',
                    },
                },
            },
        },

        // Select arrow icon
        MuiSelect: {
            styleOverrides: {
                icon: {
                    color: '#ffffff',
                },
            },
        },

        // Optionally: InputBase for generic fields
        MuiInputBase: {
            styleOverrides: {
                input: {
                    color: '#ffffff',
                },
            },
        },

        // ❌ No overrides for MuiButton — it will use default styles
    },
});

export default whiteTheme;
