import React, { useState, useEffect } from 'react'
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
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { User } from 'lucide-react';



const UserAccess = ({ user }) => {
    const [displayCreateuser, setDisplayCreateUser] = useState(false)
    const [userList, setUserList] = useState([])

    const fetchUserList = async () => {
        try {
            const res = await axios_api.get("/getallusers");
            console.log("Response from get all users API:", res);
            setUserList(res.data.data);
        } catch (error) {
            console.error("Error fetching user list:", error);

        }
    }

    console.log("Response from get all users API:", userList);

    useEffect(() => {
        fetchUserList();
    }, [displayCreateuser]);



    // Handle toggle for a user
    const handleToggle = (id, checked) => {
        setUserList((prev) =>
            prev.map((user) =>
                user.ID === id ? { ...user, ALLOWACCESS: checked } : user
            )
        );
    };

    // Save updated access for all users
    const handleSave = async () => {
        try {
            // Send only changed users OR entire list
            const payload = {
                users: userList.map((u) => ({
                    id: u.ID,
                    access: u.ALLOWACCESS,
                })),
            };

            const res = await axios_api.put('/updateaccess', payload);

            console.log('Save response:', res.data);
            alert('User access updated successfully!');
        } catch (error) {
            console.error('Error saving user access:', error);
            alert('Error updating access');
        }
    };


    return (
        <div>
            <div className='h-auto w-full bg-gray-700  rounded-sm m-2 p-6  gap-5'>
                <div className='flex items-center gap-10'>
                    <h1 className='font-bold '>DOWLOAD ACCESS</h1>
                    <IconButton onClick={() => { setDisplayCreateUser(displayCreateuser ? false : true) }}> {displayCreateuser ? <RemoveCircleIcon /> : <AddCircleIcon />} </IconButton>
                </div>
                {
                    displayCreateuser && (
                        <div className='bg-gray-900 p-2 m-3 rounded-lg ' >


                            <div className='flex gap-3 my-6 mx-2  max-h-96 overflow-y-auto justify-center '>
                                <List className='w-3xl mx-6 '>
                                    {userList.map((i) => {
                                        return (

                                            <ListItem key={i?.ID}
                                                className="bg-gray-800 rounded-lg m-2 p-2 hover:bg-gray-700 cursor-pointer  flex justify-between items-center"
                                                // className='bg-gray-800 rounded-lg m-2 p-2 hover:bg-gray-700 cursor-pointer w-screen flex justify-between '

                                                secondaryAction={<Switch
                                                    checked={i?.ALLOWACCESS}
                                                    onChange={(e) =>
                                                        handleToggle(i?.ID, e.target.checked)
                                                    }
                                                    inputProps={{ "aria-label": "controlled" }}
                                                />}

                                            >
                                                <ListItemAvatar>
                                                    <ListItemIcon className='gap-2 flex items-center'>
                                                        <User className="w-4 h-4 text-blue-400" />
                                                        <ListItemText className='text-sm text-gray-400'
                                                            primary={i?.FULLNAME}
                                                            key={i?.ID}
                                                        />
                                                    </ListItemIcon>
                                                </ListItemAvatar>

                                                {/* <div className=' '>
                                                    <FormControlLabel control={
                                                        <Switch
                                                            checked={i?.ALLOWACCESS}
                                                            // onChange={(e) => { setCreateUserData(pre => ({ ...pre, access: e.target.checked })) }}
                                                            slotProps={{ input: { 'aria-label': 'controlled' } }}
                                                        />
                                                    } label="" />
                                                </div> */}

                                            </ListItem>
                                        )

                                    })}

                                </List>
                            </div>





                            <div className='my-6 mx-6 flex justify-end'>
                                <Button variant="contained" color="primary" onClick={handleSave}>Save</Button>
                            </div>







                        </div>
                    )
                }





            </div>
        </div>
    )
}

export default UserAccess