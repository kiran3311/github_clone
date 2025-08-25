import React, { useEffect, useState } from 'react'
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

const EditUser = ({ user, onClose , onUpdate}) => {
    const [showPassword, setShowPassword] = useState(false);
    const [displayCreateuser, setDisplayCreateUser] = useState(false)
    const [newPass, setNewPass] = useState('')

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };
    const [userData, setUserData] = useState({
        username: user.USERNAME || "",
        fullname: user.FULLNAME || "",
        empcode: user.EMPCODE || "",
        password: user.PASSWORD || "",
        role: user.ROLE || "user",
        //access: user.ALLOWACCESS || false
    })


    useEffect(() => {
        setUserData({
            username: user.USERNAME || "",
            fullname: user.FULLNAME || "",
            empcode: user.EMPCODE || "",
            password: user.PASSWORD || "",
            role: user.ROLE || "user",
            //access: user.ALLOWACCESS || false
        });
    }, [user]);

    const handleEditUser = async(e) => {
        e.preventDefault();
        console.log("User data to be updated:", userData);
        try {
            if(userData.password === "") {
                alert("Please enter a password");
                return;}

            const res = await axios_api.put(`/edituserbyid/${user.ID}`, userData);
            console.log("Response from edit user API:", res);
            onUpdate(res.data.data || userData);

            // Optionally close modal
            onClose()
        } catch (error) {
            console.error("Error updating user:", error);
        }
    }

    return (

        <div>
            <div className=''>

                {
                    (
                        <div className='bg-gray-900 p-2 m-3 rounded-lg ' >
                            <div className='flex gap-3 my-6 mx-2'>

                            </div>

                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='User Name'
                                    value={userData.username}
                                    onChange={(e) => { setUserData(pre => ({ ...pre, username: e.target.value })) }}
                                />
                            </div>
                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='Full Name'
                                    value={userData.fullname}
                                    onChange={(e) => { setUserData(pre => ({ ...pre, fullname: e.target.value })) }}
                                />
                            </div>
                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='Emp Code'
                                    value={userData.empcode}
                                    onChange={(e) => { setUserData(pre => ({ ...pre, empcode: e.target.value })) }}
                                />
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
                                        value={userData.password}
                                        onChange={(e) => { setUserData(pre => ({ ...pre, password: e.target.value })) }}
                                    />
                                </FormControl>


                            </div>




                            <div className='my-6 mx-2 flex gap-6'>
                                <Button variant="contained" color="primary" onClick={handleEditUser} >Submit</Button>
                                <Button variant="outlined" color="primary" onClick={onClose}>Close</Button>
                            </div>


                        </div>
                    )
                }

            </div>
        </div>
    )
}

export default EditUser