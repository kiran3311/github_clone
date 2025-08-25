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
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import Tooltip from '@mui/material/Tooltip';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditUser from './EditUser';



const AllUserList = () => {
    const [displayCreateuser, setDisplayCreateUser] = useState(false)
    const [userList, setUserList] = useState([])
    const [editWindow, setEditWindow] = useState(false)
    const [selectedUser, setSelectedUser] = useState(null)

    const fetchUserList = async () => {
        try {
            const res = await axios_api.get("/getallusers");
            console.log("Response from get all users API:", res);
            setUserList(res.data.data);
        } catch (error) {
            console.error("Error fetching user list:", error);

        }
    }

    const handleEditWindow = (user) => {
        setEditWindow(true)
        setSelectedUser(user);
    }


    useEffect(() => {
        fetchUserList();
    }, [displayCreateuser]);

    const handleUpdateFromChild = (updatedUser) => {
        console.log("Updated user from child:", updatedUser);

        // Update in state (so UI refreshes)
        setUserList(prev =>
            prev.map(u => u.ID === updatedUser.ID ? updatedUser : u)
        );
        alert("User updated successfully");
        fetchUserList()
        setEditWindow(false); // close modal after update
    }


    const deletUserHandler = async (id, name) => {
        try {
            if (id) {
                const windowConfirm = window.confirm(`Are you sure you want to delete this user : ${name} ?`);
                if (!windowConfirm) return;
                else {
                    const res = await axios_api.delete(`/deleteuserbyid/${id}`);
                    console.log("Response from delete user API:", res);
                    if (res.data.success) {
                        alert("User deleted successfully");
                        fetchUserList(); // Refresh user list after deletion
                    }
                }

            }

        } catch (error) {
            console.error("Error deleting user:", error);
            alert("Failed to delete user");
        }
    }

    return (
        <div>
            <div className='h-auto w-full bg-gray-700  rounded-sm m-2 p-6  gap-5'>
                <div className='flex items-center gap-10'>
                    <h1 className='font-bold '>UPDATE USERS</h1>
                    <IconButton onClick={() => { setDisplayCreateUser(displayCreateuser ? false : true), setEditWindow(editWindow ? false : false) }}> {displayCreateuser ? <RemoveCircleIcon /> : <AddCircleIcon />} </IconButton>
                </div>
                {
                    displayCreateuser && (
                        <div className='bg-gray-900 p-2 m-3 rounded-lg ' >


                            <div className='flex gap-3 my-6 mx-2  max-h-44 overflow-y-auto justify-center '>
                                <List className='w-3xl mx-6 '>
                                    {userList.map((i) => {
                                        return (
                                            <>
                                                <ListItem key={i?.ID}
                                                    className="bg-gray-800 rounded-lg m-2 p-2 hover:bg-gray-700 cursor-pointer  flex justify-between items-center"
                                                    // className='bg-gray-800 rounded-lg m-2 p-2 hover:bg-gray-700 cursor-pointer w-screen flex justify-between '

                                                    secondaryAction={
                                                        <>
                                                            <Tooltip title="Edit user Details" placement="top">
                                                                <IconButton
                                                                    onClick={() => handleEditWindow(i)}
                                                                    className="px-2 py-1 text-sm flex items-center cursor-pointer" color="primary"
                                                                >
                                                                    <ModeEditOutlineOutlinedIcon className="w-auto h-4 inline-block " />

                                                                </IconButton>
                                                            </Tooltip>
                                                            <Tooltip title="Delete User" placement="top">
                                                                <IconButton
                                                                    onClick={() => deletUserHandler(i?.ID, i?.FULLNAME)}
                                                                    className="px-2 py-1 text-sm flex items-center cursor-pointer" color="primary text-red-500"
                                                                >
                                                                    <DeleteOutlinedIcon className="w-auto h-4 inline-block  text-red-500" />

                                                                </IconButton>
                                                            </Tooltip>
                                                        </>
                                                    }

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

                                            </>
                                        )

                                    })}

                                </List>



                            </div>





                            {/* <div className='my-6 mx-6 flex justify-end'>
                                <Button variant="contained" color="primary" >Save</Button>
                            </div> */}







                        </div>
                    )
                }
                {editWindow && (

                    <EditUser
                        user={selectedUser}
                        onClose={() => setEditWindow(false)}
                        onUpdate={handleUpdateFromChild}
                    />)}



            </div>
        </div>
    )
}

export default AllUserList