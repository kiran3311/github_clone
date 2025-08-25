import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import whiteTheme from '../utility/thame';

const Layout = ({ children }) => {
  return (
    // <div style={{ display: 'flex' }}>
    //   <Sidebar />
    //   <div style={{ flex: 1, padding: '1rem' }}>
    //     {/* <Outlet /> */}
    //     <ThemeProvider theme={whiteTheme}>


    //     { children }
    //     </ThemeProvider>
    //   </div>
    // </div>



    ///////////////////////////



    <div style={{ display: 'flex' }}>
      {/* Fixed Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
       // width: '250px', // adjust based on your Sidebar width
        backgroundColor: '#1f2937', // match your sidebar background
        overflowY: 'auto',
        zIndex: 1000
      }}>
        <Sidebar />
      </div>

      {/* Scrollable content */}
      <div style={{
        marginLeft: '250px', // same as sidebar width
        flex: 1,
        padding: '1rem',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <ThemeProvider theme={whiteTheme}>
          {children}
        </ThemeProvider>
      </div>
    </div>
  )
}

export default Layout