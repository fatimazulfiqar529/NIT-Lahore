import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import logo from '../assests/images/logo.png';
function Navbar(){
    return(
        <Box id="navbar">
<AppBar sx={{backgroundColor:"white",position:"fixed",padding:"1%"}}>
    <Toolbar sx={{display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
        <Box  sx={{display:"flex",flexDirection:"row",justifyContent:"flex-start",gap:"10px"}}>
            <img src={logo} alt="logo" style={{width:"70px",height:"70px"}}/>
            <Box  sx={{display:"flex",flexDirection:"column",gap:"0.2%",paddingTop:"2.3%"}}>
                <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Poppins",fontSize:"12px",fontWeight:"500"}}>NATIONAL INSTITUTE OF TECHNOLOGY</Typography>
                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"100%",height:"2%"}}></Typography>
                <Typography sx={{color:"#333333",fontFamily:"Poppins",fontSize:"10px",fontWeight:"500"}}>Powered by Arizona State University</Typography>
            </Box>
        </Box>
        <Box sx={{display:"flex",flexDirection:"row",justifyContent:"flex-start",gap:"15px"}}>
                <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>Home</Typography>
                                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
                        <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>Academics</Typography>
                                              <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"1px",height:"30px",display:"inline-block"}}></Typography>
                <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>FEST</Typography>
                                                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
<Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>Admissions</Typography>
                                                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
<Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>Faculty</Typography>
                                                               <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
 <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>Careers</Typography>
                                              <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
  <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>FAQs</Typography>
                                                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"0.1%",height:"30px",display:"inline-block"}}></Typography>
<Typography sx={{color:"rgb(128,0,0)",fontFamily:"Inter",fontSize:"16px",fontWeight:"600"}}>More</Typography>



        </Box>
    </Toolbar>
</AppBar>
        </Box>
    )
}
export default Navbar;