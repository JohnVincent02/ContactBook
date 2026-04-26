import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
function Header() {
  return (

     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"#9a9993"}}>
        <Toolbar>
       
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontFamily:'"Knewave", system-ui',color:"#211d1a" }}>
            ContactBook
          </Typography>

                           <Button color="inherit">
             <Link to={"/"} className='px-5 text-light text-decoration-none'>
        Home
      </Link>
          </Button>

                   <Button color="inherit">
             <Link to={"/form"} className='px-5 text-light text-decoration-none'>
        Add Contacts
      </Link>
          </Button>
          <Button color="inherit">
             <Link to={"/list"} className='text-light text-decoration-none'>
        Show Contacts
      </Link>
          </Button>
        </Toolbar>
      </AppBar>
    </Box>

  )
}

export default Header