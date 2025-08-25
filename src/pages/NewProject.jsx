import React, { useEffect, useState } from 'react'
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import FolderIcon from '@mui/icons-material/Folder';
import { useSelector } from 'react-redux';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios_api from "../utility/axiosInstance";
import { readJWTPayload } from "../utility/readToken";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Tooltip from '@mui/material/Tooltip';
//import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { User, Package } from 'lucide-react';



const NewProject = () => {
    const [productname, setProductname] = useState('');
    const [user, setUser] = useState({});
    const [getProductsList, setGetproductsList] = useState([]);
    const [clientname, setClientname] = useState('');
    const [getClientlist, setGetClientList] = useState([]);
    const createdby = useSelector(state => state.auth.fullName);
    function generateFolderName() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0'); // Month is 0-based
        const day = String(now.getDate()).padStart(2, '0');

        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
    }
    const dateTime = generateFolderName();

    const [uploadData, setUploadData] = useState({
        product: '',
        client: '',
        projectName: '',
        date: dateTime
    })

    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploading, setUploading] = useState(false);

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [fileData, setFile] = useState(null)
    const [fileName, setFileName] = useState("")
    const handleFileChange = (e) => {
        console.log(e.target.files[0])
        setFile(e.target.files[0])
        setFileName(e.target.files[0]?.name)
        const filesArray = Array.from(e.target.files);
        setSelectedFiles(filesArray);
    }

    const product = ["ckyc", "CTS", "Nach", "Demo", "ckyc", "CTS", "Nach", "Demo",]
    function generate(element) {
        return getProductsList.map((value) =>
            React.cloneElement(element, {
                key: value,
            }),
        );
    }

    const token = localStorage.getItem("token")
    useEffect(() => {

        const tokenData = token ? readJWTPayload(token) : {}
        setUser(tokenData)
    }, [token])

    console.log("fileName------->", fileName)
    const getAllProducts = async () => {
        try {
            const res = await axios_api.get("/getallproducts")
            console.log("getallproducts", res.data.data)
            setGetproductsList(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    const getAllClient = async () => {
        try {
            const res = await axios_api.get("/getAllClients")
            console.log("getAllClients", res)
            setGetClientList(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getAllProducts()
        getAllClient()
    }, [])


    const addProduct = async () => {
        try {
            if(!productname) {
                alert("Please enter Product Name")
                return;
            }
            const res = await axios_api.post("/createproduct", { productname: productname, createdby: user.fullname })
            console.log("addProduct......", res)
            alert(res.data.message)
            getAllProducts()
            if (res.status == 201) {

                alert(response.data.message)

            }
        } catch (error) {
            console.log(error)
        }

    }

    const addClient = async () => {
        try {
            if(!clientname) {
                alert("Please enter Client Name")
                return;
            }
            const res = await axios_api.post("/createClient", { clientname: clientname, createdby: user.fullname })
            alert(res.data.message)
            getAllClient()
            if (res.status == 201) {

                alert(response.data.message)

            }
        } catch (error) {
            console.log(error)
        }
    }



    const [open, setOpen] = React.useState(false);

    const handleClick = () => {
        setOpen(true);
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    //Upload File with Data:
    const uploadFileHandler = async () => {
        console.log(uploadData.product, uploadData.client, uploadData.projectName)
        if (!uploadData.product || !uploadData.client || !uploadData.projectName) {
            alert("Please enter All Fields")
            return;
        }
        if (!fileData) {
            alert("Please upload File")
            return;
        }

        const uploadDataObj = new FormData()
        uploadDataObj.append("product", uploadData.product)
        uploadDataObj.append("client", uploadData.client)
        uploadDataObj.append('date', uploadData.date)
        uploadDataObj.append("projectName", uploadData.projectName)
        uploadDataObj.append("file", fileData)

        console.log("Form data ;", uploadDataObj)

        try {
            setUploading(true);
            const res = await axios_api.post("/upload", uploadDataObj, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    console.log(`Upload progress: ${percent}%`);
                    setUploadProgress(percent);
                }

            });
            setOpen(true)

            console.log(res.data)


        } catch (error) {
            console.log("error while uploading file : ", error)
        } finally {
            setUploading(false);
            setUploadData({
                product: '',
                client: '',
                projectName: '',
                date: dateTime
            })
            setSelectedFiles([])
        }
    }


    return (
        <>
            <div className='flex '>

                {user?.role === "admin" && (
                    <div className='h-auto w-1/2 bg-gray-700  rounded-sm m-2 p-4  gap-2'>
                        <div className="flex gap-2">
                            <h6 className='flex-col my-auto'>Add Product  :</h6>

                            <TextField id="filled-basic" variant="outlined" className='flex-col' onChange={(e) => { setProductname(e.target.value) }} />
                            <Button variant="contained" color="primary" onClick={addProduct}>Add</Button>

                        </div>
                        <div className='overflow-auto h-32 bg-gray-900 p-2 mt-3 rounded-lg' >
                            <List >

                                {getProductsList.map((i) => {
                                    return (
                                        <ListItem>
                                            <ListItemAvatar>
                                                <ListItemIcon className='gap-2 flex items-center'>
                                                    <Package className="w-4 h-4 text-blue-400" />
                                                    <ListItemText className='text-sm text-gray-400'
                                                        primary={i?.PRODUCTNAME}
                                                        key={i?.ID}
                                                    />
                                                </ListItemIcon>
                                            </ListItemAvatar>

                                        </ListItem>
                                    )

                                })}

                            </List>
                        </div>
                    </div>
                )}


                {user?.role === "admin" && (
                    <div className='h-auto w-1/2 bg-gray-700  rounded-sm m-2 p-4  gap-2'>
                        <div className="flex gap-2">
                            <h6 className='flex-col my-auto'>Add Client  :</h6>

                            <TextField id="filled-basic" variant="outlined" className='flex-col' onChange={(e) => { setClientname(e.target.value) }} value={clientname} />
                            <Button variant="contained" color="primary" onClick={addClient}>Add</Button>

                        </div>
                        <div className='overflow-auto h-32  bg-gray-900 p-2 mt-3 rounded-lg' >
                            <List >

                                {getClientlist.map((i) => {
                                    return (
                                        <ListItem>
                                            <ListItemAvatar>
                                                <ListItemIcon className='gap-2 flex items-center'>
                                                    <User className="w-4 h-4 text-green-400" />
                                                    <ListItemText className='text-sm text-gray-400'
                                                        primary={i?.CLIENTNAME}
                                                        key={i?.ID}
                                                    />
                                                </ListItemIcon>
                                            </ListItemAvatar>
                                        </ListItem>
                                    )

                                })}

                            </List>
                        </div>
                    </div>
                )}


            </div>
            <div className='flex justify-center m-2'>

                <div className='h-auto w-full bg-gray-700  rounded-sm m-2 p-6  gap-5'>
                    <h1 className='font-bold '>UPLOAD PROJECT</h1>
                    <div className='bg-gray-900 p-2 m-3 rounded-lg'>
                        <div className='flex gap-3 my-6 mx-2'>
                            <FormControl fullWidth>
                                <InputLabel id="demo-simple-select-label">Product</InputLabel>
                                <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    value={uploadData?.product}
                                    label="Product"
                                    onChange={(e) => { setUploadData(pre => ({ ...pre, product: e.target.value })) }}
                                >
                                    {
                                        getProductsList.map((prod) => {
                                            return (

                                                <MenuItem value={prod?.PRODUCTNAME} key={prod.ID}>{prod?.PRODUCTNAME}</MenuItem>

                                            )
                                        })
                                    }

                                </Select>
                            </FormControl>
                        </div>
                        <div className='flex gap-3 my-6 mx-2'>
                            <FormControl fullWidth>
                                <InputLabel id="demo-simple-select-label">Client</InputLabel>
                                <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    value={uploadData.client}
                                    label="Client"
                                    onChange={(e) => { setUploadData(pre => ({ ...pre, client: e.target.value })) }}
                                >
                                    {getClientlist.map((client) => {
                                        return (
                                            <MenuItem value={client?.CLIENTNAME} key={client.ID}>{client?.CLIENTNAME}</MenuItem>
                                        )

                                    })}

                                </Select>
                            </FormControl>
                        </div>
                        <div className='flex gap-3 my-6 mx-2'>
                            {/* <h6 className='flex-col my-auto'>Project Name  :</h6> */}

                            <TextField id="filled-basic" variant="outlined" className='flex-col' fullWidth label='Project Name' value={uploadData.projectName} onChange={(e) => { setUploadData(pre => ({ ...pre, projectName: e.target.value })) }} />
                        </div>

                        {/* <div className='my-3'>
                        <Button
                            component="label"
                            role={undefined}
                            variant="contained"
                            tabIndex={-1}
                            startIcon={<CloudUploadIcon />}
                        >
                            Upload files
                            <VisuallyHiddenInput
                                type="file"
                                onChange={handleFileChange}
                                multiple
                                value={fileName}
                                required
                            />
                        </Button>
                      </div> */}
                        <div className="my-3 mx-2">
                            <Tooltip title="Select Zip File" placement="top">
                            <Button
                                component="label"
                                role={undefined}
                                variant="outlined"
                                color="secondary"
                                tabIndex={-1}
                                startIcon={<CloudUploadIcon />}
                                sx={{ color: "white" }}
                            >
                                Upload files
                                <VisuallyHiddenInput
                                    type="file"
                                    onChange={handleFileChange}
                                    accept=".zip"
                                    multiple
                                    required
                                />
                            </Button>
                            </Tooltip>

                            {/* Show selected file names */}
                            <div style={{ marginTop: "10px" }}>
                                {selectedFiles.length > 0 && (
                                    <ul>
                                        {selectedFiles.map((file, index) => (
                                            <li key={index}>{file.name}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>





                        <div className='my-6 mx-2'>
                            <Button variant="contained" color="primary" onClick={uploadFileHandler} >Upload</Button>
                        </div>

                    </div>
                    {/* Progress Bar */}
                    {uploading && (
                        <Box sx={{ width: "100%", marginTop: 2 }}>
                            <LinearProgress variant="determinate" value={uploadProgress} />
                            <div style={{ textAlign: "center", marginTop: "5px" }}>
                                {uploadProgress}%
                            </div>
                        </Box>
                    )}


                </div>
                <div>
                    <Snackbar open={open} autoHideDuration={5000} onClose={handleClose}>
                        <Alert
                            onClose={handleClose}
                            severity="success"
                            variant="filled"
                            sx={{ width: '100%', color: 'white' }}
                        >
                            Project Uploaded Successfully
                        </Alert>
                    </Snackbar>
                </div>
            </div>
        </>
    )
}

// For hidden input
const VisuallyHiddenInput_2 = ({ ...props }) => (
    <input style={{ display: "none" }} {...props} />
);

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

export default NewProject