import * as React from 'react';
import Box from '@mui/material/Box';
import acha from '../assests/images/acha.png';
import Typography from '@mui/material/Typography';
import ahoo from '../assests/images/ahoo.png';
function Last(){
    return(
        <Box sx={{backgroundColor:"#800000",color:"white",paddingLeft:"1%",marginBottom:"5%",paddingRight:"40%"}}>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-around",padding:"2%"}}>
            <Box sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start",gap:"1.5rem"}}>
                <img src={acha} style={{width:"50%",height:"20vh",marginLeft:"-10%"}}/>
                  <Box  sx={{display:"flex",flexDirection:"column",marginTop:"-11%"}}>
                                <Typography sx={{color:"white",fontFamily:"Poppins",fontSize:"8px",fontWeight:"400"}}>NATIONAL INSTITUTE OF TECHNOLOGY</Typography>
                                <span style={{backgroundColor:"white",width:"100%",height:"1px",display:"inline-block"}}></span>
                                <Typography sx={{color:"white",fontFamily:"Poppins",fontSize:"8px",fontWeight:"400"}}>Powered by Arizona State University</Typography>
                            </Box>
<span style={{backgroundColor:"white",width:"30%",height:"2px",display:"inline-block"}}></span>
                <img src={ahoo} style={{width:"50%",height:"20vh",marginLeft:"-2%"}}/>
<Typography component="a" href="https://www.nit.edu.pk/_files/ugd/046711_bef04ca6bd644c2fab154e3588ceb125.pdf" sx={{color:"white",marginTop:"-5%",textDecoration:"underline",fontFamily:"Inter",fontSize:"18px",fontWeight:"500"}}>
    Privacy Policy</Typography>
      <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"20px",fontWeight:"800"}}>
    Address</Typography>
    <Typography sx={{color:"white",width:"50%",fontFamily:"Inter",fontSize:"18px",fontWeight:"500",marginTop:"-3%"}}>
NIT Gate#1, Shabbir Sagheer Road
Near DHA Phase 7, Bedian,
Lahore, Pakistan
    </Typography>
    <span style={{backgroundColor:"white",width:"15%",height:"2px",display:"inline-block"}}></span>
  <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"20px",fontWeight:"800"}}>
FOR MORE INFORMATION
</Typography>
  <Typography sx={{color:"white",width:"50%",fontFamily:"Inter",fontSize:"18px",fontWeight:"500",marginTop:"-3%"}}>
info@nit.edu.pk<br/>
UAN 042 111 001 648
    </Typography>
</Box>
            <Box sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"7%",alignItems:"flex-start",gap:"1.5rem"}}>
<Typography sx={{color:"white",fontFamily:"Inter",fontSize:"18px",fontWeight:"500","&:hover":{color:"#333333"}}}>
    PAGES</Typography>
    <Typography component={"a"} href='#navbar' sx={{color:"black",fontFamily:"Inter",fontSize:"16px",fontWeight:"500",scrollBehavior:"smooth","&:hover":{color:"#333333"}}}>
    Home</Typography>
    <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"18px",fontWeight:"500","&:hover":{color:"#333333"}}}>
    Academics</Typography>
    <Typography component={"a"} href="https://www.nit.edu.pk/asu" sx={{color:"white",fontFamily:"Inter",fontSize:"18px",fontWeight:"500","&:hover":{color:"#333333"}}}>
    Powered by ASU</Typography>
     <Typography component="a" href='#con' sx={{color:"white",fontFamily:"Inter",fontSize:"18px",fontWeight:"500","&:hover":{color:"#333333"}}}>
    Contact Us</Typography>
                                
            </Box>
</Box>
        </Box>
    )
}
export default Last;