import React, { useEffect, useState } from 'react';
import { ChevronRight, ChevronDown, Download, Folder, File, Calendar, User, Package } from 'lucide-react';
import axios_api from '../utility/axiosInstance';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { readJWTPayload } from "../utility/readToken";

const Dashboard = () => {
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectedItem, setSelectedItem] = useState(null);
  const [user, setUser] = useState(null)
  const [projectHierarchy, setProjectHierarchy] = useState([])
  const [userList, setUserList] = useState([]) // State to hold user list

  const fetchUserList = async () => {
    try {
      const res = await axios_api.get("/getallusers");
      console.log("Response from get all users API:", res);
      setUserList(res.data.data);
    } catch (error) {
      console.error("Error fetching user list:", error);

    }
  }

  // useEffect(() => {
  //   fetchUserList();
  // }, []);




  console.log("User data in Dashboard:", user);

  const token = localStorage.getItem("token")
  useEffect(() => {

    const tokenData = token ? readJWTPayload(token) : {}
    setUser(tokenData)
  }, [token])


  const getProjects = async () => {
    try {
      const res = await axios_api.get('/getProjectHierarchy')
      console.log("projectHierarchy=========", res.data.data)
      setProjectHierarchy(res.data.data)
    } catch (error) {
      console.log("got error to fetch project", error)
    }
  }
  useEffect(() => {
    getProjects()
  }, [])




  const toggleExpanded = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };


  //const [selectedItems, setSelectedItems] = useState(new Set());

  const toggleSelected = (itemId) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleDownload = async (fileId) => {

    try {
      //const res = await axios_api.post("/downloadfile",  )
      const url =   `${axios_api.defaults.baseURL}/downloadfile/${fileId}?fullname=${user.fullname}`;
      window.open(url, "_blank")

      //res.save()
    } catch (error) {
      console.log("Error in download File :", error)
    }


  };

  //////////////



  // const renderTreeNode = (item, level = 0) => {
  //   const isExpanded = expandedNodes.has(item.id);
  //   const isSelected = selectedItems.has(item.id);
  //   const hasChildren = item.clients || item.projects;
  //   const indentStyle = { paddingLeft: `${level * 24 + 16}px` };

  //   const getIcon = () => {
  //     switch (item.type) {
  //       case 'product':
  //         return <Package className="w-4 h-4 text-blue-400" />;
  //       case 'client':
  //         return <User className="w-4 h-4 text-green-400" />;
  //       case 'project':
  //         return <File className="w-4 h-4 text-yellow-400" />;
  //       default:
  //         return <Folder className="w-4 h-4 text-gray-400" />;
  //     }
  //   };

  //   return (
  //     <div key={item.id}>
  //       <div
  //         className={`flex items-center py-2 px-2 hover:bg-gray-700 cursor-pointer rounded transition-colors ${
  //           isSelected ? 'bg-blue-600/20 border-l-2 border-blue-400' : ''
  //         }`}
  //         style={indentStyle}
  //       >
  //         {hasChildren && (
  //           <button
  //             onClick={() => toggleExpanded(item.id)}
  //             className="mr-2 text-gray-400 hover:text-white"
  //           >
  //             {isExpanded ? (
  //               <ChevronDown className="w-4 h-4" />
  //             ) : (
  //               <ChevronRight className="w-4 h-4" />
  //             )}
  //           </button>
  //         )}

  //         {!hasChildren && <div className="w-6 mr-2" />}

  //         <div className="flex items-center flex-1" onClick={() => item.type === 'project' && toggleSelected(item.id)}>
  //           {getIcon()}
  //           <span className="ml-2 text-gray-200 flex-1">{item.name}</span>

  //           {item.type === 'project' && (
  //             <div className="flex items-center space-x-4 text-sm text-gray-400">
  //               <span className="flex items-center">
  //                 <Calendar className="w-3 h-3 mr-1" />
  //                 {item.date}
  //               </span>
  //               <span>{item.size}</span>
  //               {isSelected && (
  //                 <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
  //               )}
  //             </div>
  //           )}
  //         </div>
  //       </div>

  //       {isExpanded && hasChildren && (
  //         <div>
  //           {item.clients && item.clients.map(client => renderTreeNode(client, level + 1))}
  //           {item.projects && item.projects.map(project => renderTreeNode(project, level + 1))}
  //         </div>
  //       )}
  //     </div>
  //   );
  // };




  /////////////////////





  const renderTreeNode = (item, level = 0) => {
    const isExpanded = expandedNodes.has(item.id);
    const hasChildren = item.clients || item.projects;
    const indentStyle = { paddingLeft: `${level * 24 + 16}px` };

    const getIcon = () => {
      switch (item.type) {
        case 'product':
          return <Package className="w-4 h-4 text-blue-400" />;
        case 'client':
          return <User className="w-4 h-4 text-green-400" />;
        case 'project':
          return <File className="w-4 h-4 text-yellow-400" />;
        default:
          return <Folder className="w-4 h-4 text-gray-400" />;
      }
    };

    return (
      <div key={item.id}>
        <div className="flex items-center py-2 px-2 hover:bg-gray-700 rounded" style={indentStyle}>
          {hasChildren && (
            <button
              onClick={() => toggleExpanded(item.id)}
              className="mr-2 text-gray-400 hover:text-white"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}
          {!hasChildren && <div className="w-6 mr-2" />}

          <div className="flex items-center flex-1">
            {getIcon()}
            <span className="ml-2 flex-1">{item.name}</span>

            {item.type === 'project' && (
              <>
                <div className="flex items-center space-x-4 text-sm text-gray-400 mx-3">
                  <span>Author : {item.author}</span>
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {item.date}
                  </span>
                  <span> {item.size}</span>

                </div>

                {((user.role === "admin") || (user.role === "user" && user.access)) && (
                  <Tooltip title="Download" placement="top">
                    <IconButton
                      onClick={() => handleDownload(item.id)}
                      className="px-2 py-1 text-sm flex items-center cursor-pointer" color="primary"
                    >
                      <Download className="w-auto h-4 inline-block " />

                    </IconButton>
                  </Tooltip>
                )}

              </>
            )}
          </div>
        </div>

        {isExpanded && hasChildren && (
          <div>
            {item.clients && item.clients.map(client => renderTreeNode(client, level + 1))}
            {item.projects && item.projects.map(project => renderTreeNode(project, level + 1))}
          </div>
        )}
      </div>
    );
  };



  return (
    <div className="bg-gray-700 min-h-full   text-white rounded-lg">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
          {/* <p className="text-gray-400">Manage and download your projects</p> */}
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg">
          <div className="border-b border-gray-700 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center">
                <Download className="w-5 h-5 mr-2 text-blue-400" />
                Download Projects
              </h2>
              {/* <button
                onClick={handleDownload}
                disabled={selectedItems.size === 0}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${selectedItems.size > 0
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
              >
                <Download className="w-4 h-4" />
                <span>Download ({selectedItems.size})</span>
              </button> */}
            </div>
          </div>

          <div className="p-4">
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-4">
                Navigate through Products → Clients → Projects.
              </p>
            </div>

            <div className="bg-gray-900 rounded-lg max-h-80 overflow-y-auto">
              {projectHierarchy.map(product => renderTreeNode(product))}
            </div>
          </div>

          {selectedItems.size > 0 && (
            <div className="border-t border-gray-700 p-4 bg-gray-750 rounded-b-lg">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">
                  {selectedItems.size} project(s) selected
                </span>
                <button
                  onClick={() => setSelectedItems(new Set())}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center">
              <Package className="w-8 h-8 text-blue-400" />
              <div className="ml-3">
                <p className="text-2xl font-bold">{projectHierarchy.length}</p>
                <p className="text-gray-400">Products</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center">
              <User className="w-8 h-8 text-green-400" />
              <div className="ml-3">
                <p className="text-2xl font-bold">
                  {projectHierarchy.reduce((acc, product) => acc + product.clients.length, 0)}
                </p>
                <p className="text-gray-400">Clients</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center">
              <File className="w-8 h-8 text-yellow-400" />
              <div className="ml-3">
                <p className="text-2xl font-bold">
                  {projectHierarchy.reduce((acc, product) =>
                    acc + product.clients.reduce((clientAcc, client) =>
                      clientAcc + client.projects.length, 0), 0)}
                </p>
                <p className="text-gray-400">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


