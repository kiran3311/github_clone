import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import FilledInput from '@mui/material/FilledInput';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import Switch from '@mui/material/Switch';
import axios_api from '../utility/axiosInstance';


const ChangePass = ({ user }) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [oldshowPassword, setOldShowPassword] = React.useState(false);
    const [displayCreateuser, setDisplayCreateUser] = useState(false)

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleClickOldShowPassword = () => setOldShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };


    const [ChangePassData, setChangePassData] = useState({
        username: user.username || "",
        oldPassword: "",
        newPassword: "",

    })



    console.log("UserData from change pass---", user)

    const handleChangePassword = async () => {
        try {
            const res = await axios_api.post(`/changepassword/${user.id}`, ChangePassData);
            console.log("Response from Pssword change API:", res);
            if (res.success === true || res.status === 200) {
                console.log("Pssword change successfully", res.data.message);
                alert(res.data.message)
                // Optionally, reset the form or show a success message
                setChangePassData({
                    oldPassword: "",
                    newPassword: "",
                });
            } else {
                console.error("Failed to Pssword change", res.data);
                alert(res.data.message)
            }
        } catch (error) {
            console.error("Error Pssword change:", error);
        }
    }
    return (
        <div>
            <div className='h-auto w-full bg-gray-700  rounded-sm m-2 p-6  gap-5'>
                <div className='flex items-center gap-10'>
                    <h1 className='font-bold '>CHANGE PASSWORD</h1>
                    <IconButton onClick={() => { setDisplayCreateUser(displayCreateuser ? false : true) }}> {displayCreateuser ? <RemoveCircleIcon /> : <AddCircleIcon />} </IconButton>
                </div>
                {
                    displayCreateuser && (
                        <div className='bg-gray-900 p-2 m-3 rounded-lg ' >
                            <div className='flex gap-3 my-6 mx-2'>

                            </div>

                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='User Name'
                                    value={user.username} disabled />
                            </div>

                            <div className='flex gap-3 my-6 mx-2 w-full'>
                                <FormControl variant="outlined" sx={{ width: "100%", marginRight: "15px" }}>
                                    <InputLabel htmlFor="outlined-adornment-password">Old Password</InputLabel>
                                    <OutlinedInput
                                        id="outlined-adornment-password"
                                        type={oldshowPassword ? 'text' : 'password'}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        oldshowPassword ? 'hide the password' : 'display the password'
                                                    }
                                                    onClick={handleClickOldShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                    edge="end"
                                                >
                                                    {oldshowPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                        label="Old Password"
                                        value={ChangePassData.oldPassword}
                                        onChange={(e) => { setChangePassData(pre => ({ ...pre, oldPassword: e.target.value })) }}
                                    />
                                </FormControl>


                            </div>

                            <div className='flex gap-3 my-6 mx-2 w-full'>
                                <FormControl variant="outlined" sx={{ width: "100%", marginRight: "15px" }}>
                                    <InputLabel htmlFor="outlined-adornment-password">New Password</InputLabel>
                                    <OutlinedInput
                                        id="outlined-adornment-password"
                                        type={showPassword ? 'text' : 'password'}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={
                                                        showPassword ? 'hide the password' : 'display the password'
                                                    }
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                        label="New Password"
                                        value={ChangePassData.newPassword}
                                        onChange={(e) => { setChangePassData(pre => ({ ...pre, newPassword: e.target.value })) }}
                                    />
                                </FormControl>


                            </div>







                            <div className='my-6 mx-2'>
                                <Button variant="contained" color="primary" onClick={handleChangePassword} >Submit</Button>
                            </div>

                        </div>
                    )
                }





            </div>
        </div>
    )
}

export default ChangePass