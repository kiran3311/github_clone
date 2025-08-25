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
import CreateUser from '../components/CreateUser';
import { readJWTPayload } from "../utility/readToken";
import ChangePass from '../components/ChangePass';
import UserAccess from '../components/UserAccess';
import AllUserList from '../components/AllUserList';



const UserManagement = () => {
  const [user, setUser] = useState({});
  const token = localStorage.getItem("token")
  useEffect(() => {

    const tokenData = token ? readJWTPayload(token) : {}
    setUser(tokenData)
  }, [token])

  console.log("User data in UserManagement:", user);
  return (
    <div>
      {user && (user.role === "user" || user.role === "admin") && (
        <div className='my-4 mx-2'>
          <ChangePass user={user} />
        </div>
      )}
      {user && user.role === "admin" && (
        <>
          <div className='my-4 mx-2'>
            <CreateUser />
          </div>

          <div className='my-4 mx-2'>
            <UserAccess user={user} />
          </div>
          <div className='my-4 mx-2'>
            <AllUserList />
          </div>
        </>)}




    </div>
  )
}

export default UserManagement