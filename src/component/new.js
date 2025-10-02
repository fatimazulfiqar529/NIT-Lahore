import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import helllo from '../assests/images/helllo.jpg';
import Typography from '@mui/material/Typography';
function New(){
    return(
<Box sx={{backgroundImage:`url(${helllo})` ,backgroundAttachment:"fixed",backgroundSize:"cover",backgroundRepeat:"no-repeat",padding:"6%"}}>
<Box sx={{backgroundColor:"white",display:"flex",flexDirection:"column",color:"#8f1818ff",padding:"2%",marginLeft:"28%",width:"40%",gap:"1rem"}}>
<Typography sx={{fontFamily:"Poppins",fontSize:"24px",fontWeight:"700"}}>
    "Education is learning to think, create, and transform."
</Typography>
<Typography sx={{fontFamily:"Inter",fontSize:"12px",fontWeight:"400"}}>
Download Prospectus
</Typography>
<form style={{marginLeft:"4%",display:"flex",flexDirection:"column",justifyContent:"flex-start",gap:"1.5rem"}}>
        <Box>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",}} for="name">Full Name</label><br/>
        <input type="text" style={{border:"1px #8b1a1a solid",borderRadius:"6px",height:"5vh",width:"95%"}} required/>
        </Box>
         <Box>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",}} for="name">Email</label><br/>
        <input type="email" style={{border:"1px #8b1a1a solid",borderRadius:"6px",height:"5vh",width:"95%"}} required/>
        </Box>
            <Box>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",}} for="name">Phone Number</label><br/>
        <input type="tel" style={{border:"1px #8b1a1a solid",borderRadius:"6px",height:"5vh",width:"95%"}} required/>
        </Box>
               <Box>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",}} for="name">Message</label><br/>
        <input type="tel" style={{border:"1px #8b1a1a solid",borderRadius:"6px",height:"7vh",width:"95%"}} required/>
        </Box>
        <Button variant='contained' sx={{border:"1px #8b1a1a solid",FontFamily:"inter",fontSize:"16px",fontWeight:"600",backgroundColor:"#8b1a1a",color:"white",width:"95%",borderRadius:"6px",height:"5vh","&.Mui-disabled":{backgroundColor:"#8b1a1a",color:"white",opacity:"0.5"}}}>Submit</Button>
    </form>
</Box>
</Box>
    )
}
export default New;