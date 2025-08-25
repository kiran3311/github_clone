import React, { useEffect, useState } from 'react';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import SettingsIcon from '@mui/icons-material/Settings'
import InfoIcon from '@mui/icons-material/Info'
import CodeIcon from '@mui/icons-material/Code';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import CreateNewFolderIcon from '@mui/icons-material/CreateNewFolder';
import { Link } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';
import axios_api from '../utility/axiosInstance'
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { readJWTPayload } from "../utility/readToken";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
const Sidebar = () => {
    const userid = useSelector(state => state.auth.id);
    const navigate = useNavigate();
    const [user, setUser] = useState({});

    const token = localStorage.getItem("token")
    useEffect(() => {

        const tokenData = token ? readJWTPayload(token) : {}
        setUser(tokenData)
    }, [token])

    const logout = async (e) => {
        // e.preventDefault();
        try {
            const res = await axios_api.get(`/logoutuser/${user.id}`)
            console.log("Response from logout API:", res);

        } catch (error) {
            console.log("logoutuser ---", error)
        } finally {
            localStorage.removeItem("token");
            navigate("/");
        }
    }



    const getRandomAvatarColor = () => {
        const colors = [
            "#E57373", "#64B5F6", "#81C784", "#FFD54F", "#BA68C8",
            "#4DB6AC", "#FF8A65", "#7986CB", "#A1887F", "#F06292"
        ];

        // Pick random color
        return colors[Math.floor(Math.random() * colors.length)];
    };

    const getFirstLastInitials = (fullName) => {
        const parts = fullName.trim().split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };


    function stringAvatar(name) {
        return {
            sx: {
                bgcolor: getRandomAvatarColor(),
            },
            // children: `${name?.split(' ')[0][0]}${name?.split(' ')[1][0]}`,
            children: getFirstLastInitials(name),

        };
    }

    return (
        <div className="w-60 bg-gray-900 text-white h-screen p-4 flex flex-col">
            <div>
                <h2 className="text-xl font-bold mb-6"><CodeIcon sx={{ color: 'white' }} /> Code Manager</h2>

                <List disablePadding>
                    <ListItem
                        // button
                        component={Link}
                        to="/dashboard"
                        sx={{
                            borderRadius: '0.375rem',
                            '&:hover': {
                                backgroundColor: '#1f2937', // tailwind's gray-800
                            },
                            cursor: "pointer"
                        }}
                    >
                        <ListItemIcon>
                            <HomeIcon sx={{ color: 'white' }} />
                        </ListItemIcon>
                        <ListItemText primary="Home" sx={{ color: 'white' }} />
                    </ListItem>

                    <ListItem
                        // button
                        component={Link}
                        to="/newPoject"
                        sx={{
                            borderRadius: '0.375rem',
                            '&:hover': {
                                backgroundColor: '#1f2937',
                            },
                            cursor: "pointer"
                        }}
                    >
                        <ListItemIcon>
                            <CreateNewFolderIcon sx={{ color: 'white' }} />
                        </ListItemIcon>
                        <ListItemText primary="New Project" sx={{ color: 'white' }} />
                    </ListItem>

                    <ListItem
                        //button
                        component={Link}
                        to="/userManagement"
                        sx={{
                            borderRadius: '0.375rem',
                            '&:hover': {
                                backgroundColor: '#1f2937',
                            },
                            cursor: "pointer"
                        }}
                    >
                        <ListItemIcon>
                            <ManageAccountsOutlinedIcon sx={{ color: 'white' }} />
                        </ListItemIcon>
                        <ListItemText primary="User Setting" sx={{ color: 'white' }} />
                    </ListItem>
                </List>
            </div>

            <div className="mt-auto">
                <List>
                    <ListItem button sx={listItemStyles} onClick={logout}>
                        <ListItemIcon><LogoutIcon sx={iconStyle} /></ListItemIcon>
                        <ListItemText primary="Logout" />
                    </ListItem>
                    {/* <ListItem button sx={listItemStyles} >
                        <ListItemIcon><AccountCircleIcon sx={iconStyle} /></ListItemIcon>
                        <ListItemText primary={user.fullname} />
                    </ListItem> */}
                </List>
                <div className='flex items-center  mt-1 pt-3 border-t-2'>
                    <span className='flex gap-2 items-center'> <Stack direction="row" spacing={2}>
                        <Avatar {...stringAvatar(`${user?.fullname}`)} />

                    </Stack>{user.fullname}</span>
                </div>
            </div>
        </div>
    )
}



const listItemStyles = {
    borderRadius: '0.375rem',
    '&:hover': { backgroundColor: '#1f2937' },
    color: 'white',
    cursor: 'pointer',
};

const iconStyle = { color: 'white' };


export default Sidebar  