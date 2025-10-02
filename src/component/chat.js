import * as React from 'react';
import Box from "@mui/material/Box";
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
function Chat({onClose}){
    return(
<Box sx={{backgroundColor:"#f5dada",width:{lg:"30%",md:"60%",sm:"60%",xs:"60%"},top:"-50vh",margin:"20%"}}>
    <Box  sx={{backgroundColor:"#9e1c1c",color:"white",display:"flex",flexDirection:"row",justifyContent:"space-between",padding:"1%"}}>
<Box sx={{display:"flex",flexDirection:"row",gap:"10px"}}>
    <AutoAwesomeIcon/>
    <Typography sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"600",}}>
            AI Site Chat</Typography></Box>
    <Button onClick={onClose} sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"600",color:"white",marginTop:"-3%"}}>___</Button>
    </Box>
    <Box sx={{backgroundColor:"#b88383ff",padding:"5%"}}>
         <Box sx={{backgroundColor:"white",color:"#8b1a1a",borderRadius:"15px",display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"3%"}}>
<Box sx={{display:"flex",flexDirection:"row",gap:"6px",paddingBottom:"1.5%"}}>
    <AutoAwesomeIcon sx={{color:"#8b1a1a"}}/>
    <Typography sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"600",}}>
            We are currently offline. Contact us and we'll get back to you.</Typography>
            </Box>
  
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
        <Button variant='contained' disabled  sx={{border:"1px #8b1a1a solid",ntFamily:"inter",fontSize:"16px",fontWeight:"600",backgroundColor:"#8b1a1a",color:"white",width:"95%",borderRadius:"6px",height:"5vh","&.Mui-disabled":{backgroundColor:"#8b1a1a",color:"white",opacity:"0.5"}}}>Submit</Button>
    </form>
    <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-between",marginTop:"1.5rem",marginLeft:"5%"}}>
            <Button variant='contained'  disabled  sx={{border:"1px #8b1a1a solid",ntFamily:"inter",fontSize:"10px",fontWeight:"600",color:"#8b1a1a",backgroundColor:"white",width:"95%",borderRadius:"13px",height:"5vh","&.Mui-disabled":{color:"#8b1a1a",backgroundColor:"white",opacity:"0.5"}}}>The chat is currently offline. 
                        <SendIcon  sx={{color:"#8b1a1a",marginLeft:"35%"}}/>        
</Button>
</Box>
</Box>
  </Box>
</Box>
    );
}
export default Chat;