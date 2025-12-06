import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import { removeToken } from '../features/auth/authSlice'
import { useEffect } from 'react';
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
const pages = ['Products', 'Basket'];
const settings = ['Register', 'Login', 'Logout'];
const categories = ['מתנות', 'תכשיטים', 'שטויות', 'אביזרים טכנולוגים'];
function Navbar() {
  const dispatch = useDispatch()
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const navigate=useNavigate() 
    useEffect(() => {
            
            navigate("/login")
      },[settings])
   
   const handleOpenNavMenu = (event) => { setAnchorElNav(event.currentTarget); };
  const handleOpenUserMenu = (event) => { setAnchorElUser(event.currentTarget); };
  const handleCloseNavMenu = () => { setAnchorElNav(null); };
  const handleCloseUserMenu = (setting) => { setAnchorElUser(null); };
  const [anchorElCategories, setAnchorElCategories] = React.useState(null);
  const handleOpenCategoriesMenu = (event) => { setAnchorElCategories(event.currentTarget); };
  const handleCloseCategoriesMenu = () => { setAnchorElCategories(null); };
  return (
    <AppBar position="static" sx={{ backgroundColor: '#b2ebf2', color: '#004d40' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography variant="h6" noWrap component="a" href="/" sx={{ mr: 2, display: { xs: 'none', md: 'flex' }, fontFamily: 'monospace', fontWeight: 700, letterSpacing: '.2rem', color: 'inherit', textDecoration: 'none', }} >
            Hi5 Shop
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton size="large" aria-label="menu" onClick={handleOpenNavMenu} color="inherit" >
              <MenuIcon />
            </IconButton>
            <Menu anchorEl={anchorElNav} open={Boolean(anchorElNav)} onClose={handleCloseNavMenu} >
              {pages.map((page) => (<MenuItem key={page} onClick={() => {handleCloseNavMenu()}}>
                <Typography textAlign="center">
                  {page}
                </Typography>
              </MenuItem>
              ))}
            </Menu>
          </Box>
          <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
          <Typography variant="h5" noWrap component="a" href="/" sx={{ mr: 2, display: { xs: 'flex', md: 'none' }, fontFamily: 'monospace', fontWeight: 700, letterSpacing: '.2rem', color: 'inherit', textDecoration: 'none', }} >
            Hi5 Shop
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
              <Button key={page} onClick={() => navigate(`/${page}`)} sx={{ my: 2, color: '#004d40', display: 'block' }} >{page}</Button >
            ))}
            <Button onClick={handleOpenCategoriesMenu} sx={{ my: 2, color: '#004d40', display: 'block' }} >
              קטגריות
            </Button>
            <Menu anchorEl={anchorElCategories}
              open={Boolean(anchorElCategories)}
              onClose={handleCloseCategoriesMenu} >
              {categories.map((category) => (
                <MenuItem key={category} onClick={() => {
                  handleCloseCategoriesMenu();
                  navigate(`/category/${encodeURIComponent(category)}`);
                }} >
                  <Typography textAlign="center">
                    {category}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="אפשרויות משתמש">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="User Avatar" />
              </IconButton>
            </Tooltip>
            <Menu sx={{ mt: '45px' }} anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={() => handleCloseUserMenu(null)} >
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={() => {
                  if (setting === 'Logout') {
                    dispatch(removeToken())
                  } 
                  navigate(`/${setting}`);
                }}>
                  <Typography textAlign="center">
                    {setting}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container >
    </AppBar >
  );
}



export default Navbar;