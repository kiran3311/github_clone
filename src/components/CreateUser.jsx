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


const CreateUser = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [displayCreateuser, setDisplayCreateUser] = useState(false)

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };


    const [createUserData, setCreateUserData] = useState({
        username: "",
        fullname: "",
        empcode: "",
        password: "",
        role: "user",
        access: false

    })



    console.log("createUserData---", createUserData)

    const handleCreateUser = async () => {
        try {
            if(!createUserData.username || !createUserData.fullname || !createUserData.empcode || !createUserData.password) {
                alert("Please fill all the fields");
                return;
            }
            const res = await axios_api.post("/createuser", createUserData);
            console.log("Response from create user API:", res);
            if (res.status === 200) {
                console.log("User created successfully", res.data.message);
                alert(res.data.message)
                // Optionally, reset the form or show a success message
                setCreateUserData({
                    username: "",
                    fullname: "",
                    empcode: "",
                    password: "",
                    role: "user",
                    access: false
                });
            } else {
                console.error("Failed to create user", res.data);
            }
        } catch (error) {
            console.error("Error creating user:", error);
        }
    }


    return (
        <div>
            <div className='h-auto w-full bg-gray-700  rounded-sm m-2 p-6  gap-5'>
                <div className='flex items-center gap-10'>
                    <h1 className='font-bold '>CREATE NEW USER</h1>
                    <IconButton onClick={() => { setDisplayCreateUser(displayCreateuser ? false : true) }}> {displayCreateuser ? <RemoveCircleIcon /> : <AddCircleIcon />} </IconButton>
                </div>
                {
                    displayCreateuser && (
                        <div className='bg-gray-900 p-2 m-3 rounded-lg ' >
                            <div className='flex gap-3 my-6 mx-2'>

                            </div>

                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='User Name'
                                    value={createUserData.username}
                                    onChange={(e) => { setCreateUserData(pre => ({ ...pre, username: e.target.value })) }} />
                            </div>
                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='Full Name'
                                    value={createUserData.fullname}
                                    onChange={(e) => { setCreateUserData(pre => ({ ...pre, fullname: e.target.value })) }} />
                            </div>
                            <div className='flex gap-3 my-6 mx-2'>
                                <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='Emp Code'
                                    value={createUserData.empcode}
                                    onChange={(e) => { setCreateUserData(pre => ({ ...pre, empcode: e.target.value })) }} />
                            </div>


                            <div className='flex gap-3 my-6 mx-2 w-full'>
                                <FormControl variant="outlined" sx={{ width: "100%", marginRight: "15px" }}>
                                    <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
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
                                        label="Password"
                                        value={createUserData.password}
                                        onChange={(e) => { setCreateUserData(pre => ({ ...pre, password: e.target.value })) }}
                                    />
                                </FormControl>


                            </div>
                            <div className='flex gap-3 my-6 mx-2 w-full'>
                                <FormControl fullWidth sx={{ width: "100%", marginRight: "15px" }}>
                                    <InputLabel id="demo-simple-select-label">Role</InputLabel>
                                    <Select
                                        labelId="demo-simple-select-label"
                                        id="demo-simple-select"

                                        label="Product"
                                        value={createUserData.role}
                                        onChange={(e) => { setCreateUserData(pre => ({ ...pre, role: e.target.value })) }}

                                    >
                                        <MenuItem value='admin' key='admin'>admin</MenuItem>
                                        <MenuItem value='user' key='admin'>user</MenuItem>

                                    </Select>
                                </FormControl>
                            </div>


                            <div className='my-6 mx-2'>
                                <FormControlLabel control={
                                    <Switch
                                        checked={createUserData.access}
                                        onChange={(e) => { setCreateUserData(pre => ({ ...pre, access: e.target.checked })) }}
                                        slotProps={{ input: { 'aria-label': 'controlled' } }}
                                    />
                                } label="Download Access" />
                            </div>



                            <div className='my-6 mx-2'>
                                <Button variant="contained" color="primary" onClick={handleCreateUser} >Submit</Button>
                            </div>

                        </div>
                    )
                }





            </div>
        </div>
    )
}

export default CreateUser