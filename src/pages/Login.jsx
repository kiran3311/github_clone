import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Button from '@mui/material/Button';
import Silk from '../../src/utility/Silk/Slilk';
import { useDispatch } from 'react-redux';
import { setCredintials } from "../store/authSlice"
import { useNavigate } from 'react-router-dom';
import axios_api from "../utility/axiosInstance"
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';

const Login = () => {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => event.preventDefault();
    const handleMouseUpPassword = (event) => event.preventDefault();
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [pass, setPass] = useState('')

    const [userData, setUserData] = useState('')


    console.log("Token data------",userData)
    const BootstrapInput = styled(InputBase)(({ theme }) => ({
        'label + &': {
            marginTop: theme.spacing(3),
        },
        '& .MuiInputBase-input': {
            borderRadius: 4,
            position: 'relative',
            //backgroundColor: '#F3F6F9',
            border: '1px solid',
            borderColor: 'black',
            fontSize: 16,
            width: '270px',
            padding: '10px 12px',
            transition: theme.transitions.create([
                'border-color',
                'background-color',
                'box-shadow',
            ]),
            // Use the system font instead of the default Roboto font.
            fontFamily: [
                '-apple-system',
                'BlinkMacSystemFont',
                '"Segoe UI"',
                'Roboto',
                '"Helvetica Neue"',
                'Arial',
                'sans-serif',
                '"Apple Color Emoji"',
                '"Segoe UI Emoji"',
                '"Segoe UI Symbol"',
            ].join(','),
            '&:focus': {
                boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
                borderColor: theme.palette.primary.main,
            },
            ...theme.applyStyles('dark', {
                backgroundColor: '#1A2027',
                borderColor: '#2D3843',
            }),
        },
    }));

    const handleLogin = async () => {
        console.log("Object --:  ", username, pass)
        try {
            if (!username || !pass) {
                alert("Please Entered UserName And Password")
                return
            }
            const res = await axios_api.post("/loginuser", { username, pass });
            console.log("data--", res)
           // const decoded = jwt_decode(res.data.token);
           // dispatch(setCredintials({ user: res.data.data, token: res.data.token }));
            setUserData(res)
            localStorage.setItem("token", res.data.token)
            alert(res.data.message)
            navigate('/dashboard');
        } catch (err) {
            // alert(err);
            console.log(err)
            if (err.response) {
                console.error("Server responded with error:", err.response.data);
                alert(err.response.data.message)
            } else if (err.request) {
                console.error("Request was made but no response received:", err.request);
            } else {
                console.error("Unexpected error:", err.message);
            }
        }
    }


    return (
        <div className="relative w-full h-screen overflow-hidden">
            {/* Background Animation */}
            <div className="absolute inset-0 -z-10">
                <Silk
                    speed={5}
                    scale={1}
                    color="#03376b"
                    noiseIntensity={1.5}
                    rotation={0}
                />
            </div>

            {/* Centered Login Box */}
            <div className="flex items-center justify-center h-full">

                <div className="flex flex-col items-center justify-center h-auto w-auto bg-gray-700  gap-5 border-2 border-gray-300 rounded-lg shadow-lg p-8 transition delay-100 duration-300 ease-in-out ">
                    <h1 className="text-3xl font-bold">Sign In</h1>
                    <div className="flex flex-col items-center justify-center gap-4">
                        {/* <FormControl variant="standard">
                            <InputLabel shrink htmlFor="bootstrap-input" sx={{ color: '#CCCCCC' }}>
                                User Name
                            </InputLabel>
                            <BootstrapInput id="bootstrap-input"
                                onChange={(e) => { setUsername(e.target.value) }}
                                value={username}
                            />
                        </FormControl>
                        <FormControl variant="standard">
                            <InputLabel shrink htmlFor="bootstrap-input" sx={{ color: '#CCCCCC' }}>
                                Password
                            </InputLabel>
                            <BootstrapInput id="bootstrap-input"
                                onChange={(e) => {
                                    setPass(e.target.value)
                                }}
                                value={pass}
                            />
                        </FormControl> */}

{/* 
                        <TextField sx={{ m: 1, width: '35ch', color: '#b3e5fc' }} id="outlined-basic" label="User Name" variant="outlined" color="primary"
                            onChange={(e) => { setUsername(e.target.value) }}
                            value={username}
                        />
                        <FormControl sx={{ m: 1, width: '35ch', color: '#b3e5fc' }} variant="outlined" >
                            <InputLabel htmlFor="outlined-adornment-password" sx={{ color: '#b3e5fc' }}>Password</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            onMouseUp={handleMouseUpPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                label="Password"
                                onChange={(e) => {
                                    setPass(e.target.value)
                                }}
                                value={pass}
                                sx={{ color: '#b3e5fc' }}
                            />
                        </FormControl> */}




                        <TextField
                            id="outlined-basic"
                            label="User Name"
                            variant="outlined"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            sx={{
                                m: 1,
                                width: '35ch',
                                '& .MuiInputBase-input': { color: '#c2c2c2' }, // Input text
                                '& .MuiInputLabel-root': { color: '#c2c2c2' }, // Label default
                                '& .MuiInputLabel-root.Mui-focused': { color: '#c2c2c2' }, // Label focused
                                '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#c2c2c2'
                                },
                                '&:hover .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
                                    borderColor: 'black'
                                },
                                '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#1976d2'
                                }
                            }}
                        />

                        <FormControl
                            variant="outlined"
                            sx={{
                                m: 1,
                                width: '35ch',
                                '& .MuiInputBase-input': { color: '#c2c2c2' },
                                '& .MuiInputLabel-root': { color: '#c2c2c2' },
                                '& .MuiInputLabel-root.Mui-focused': { color: '#c2c2c2' },
                                '& .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#c2c2c2'
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#1976d2'
                                },
                                '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#1976d2'
                                }
                            }}
                        >
                            <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                value={pass}
                                onChange={(e) => setPass(e.target.value)}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            onMouseUp={handleMouseUpPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                label="Password"
                            />
                        </FormControl>



                        <Button variant="contained" onClick={handleLogin}>Log In</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
