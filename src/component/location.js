import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ach from '../assests/images/ach.png';
import maps from '../assests/images/maps.png';
import Button from '@mui/material/Button';

function Location(){
    return(
<Box sx={{backgroundColor:"white",marginTop:"2%",}}>
    <Box sx={{display:"flex",flexDirection:"row"}}>
        <Box sx={{display:"flex",flexDirection:"column",backgroundColor:"#d2a2a2ff",padding:"7%",gap:"1.5rem",width:"50%"}}>
            <Box sx={{display:"flex",flexDirection:"row",gap:"3rem"}}>
                        <Box sx={{display:"flex",flexDirection:"column"}}>
             <img src={ach} alt="ach" style={{width:"100%",height:"8vh"}}/>
               <Box  sx={{display:"flex",flexDirection:"column",marginTop:"-5%"}}>
                <Typography sx={{color:"rgb(128,0,0)",fontFamily:"Poppins",fontSize:"7px",fontWeight:"500"}}>NATIONAL INSTITUTE OF TECHNOLOGY</Typography>
                <Typography sx={{backgroundColor:"rgb(128,0,0)",width:"100%",height:"2px"}}></Typography>
                <Typography sx={{color:"#333333",fontFamily:"Poppins",fontSize:"7px",fontWeight:"500"}}>Powered by Arizona State University</Typography>
            </Box>
</Box>
                        <Box sx={{display:"flex",flexDirection:"column"}}>
            <Typography sx={{color:"#8b0000",fontFamily:"Poppins",fontSize:"35px",marginTop:"-2%",fontWeight:"800",whiteSpace:"wrap"}}>
                LOCATE US
            </Typography>
             <Typography sx={{color:"#8b0000",fontFamily:"inter",fontSize:"16px",width:"60%",fontWeight:"500",whiteSpace:"wrap"}}>
1, Shabbir Sagheer Road, Near DHA Phase 7, Bedian Lahore, Pakistan
            </Typography>
</Box>

            </Box>
            <a href="https://www.google.com/maps/search/national+institute+of+technology+lahore/@31.4850225,74.0594748,61279m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MDkxMC4wIKXMDSoASAFQAw%3D%3D">
             <img  src={maps} style={{width:"100%"}}/>
</a>
        </Box>
        <Box sx={{display:"flex",flexDirection:"column",backgroundColor:"#f1d8d8ff",padding:"7%",gap:"1.5rem",width:"50%"}}>
 <Typography sx={{color:"#8b0000",fontFamily:"Poppins",fontSize:"28px",fontWeight:"800",whiteSpace:"wrap"}}>
                Request Callback
            </Typography>
             <form style={{marginLeft:"4%",display:"flex",flexDirection:"column",justifyContent:"flex-start",gap:"1.5rem"}}>
        <Box sx={{display:"flex",flexDirection:"row",gap:"1rem"}}>
            <Box sx={{display:"flex",flexDirection:"column"}}>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",color:"#8b1a1a"}} for="name">First Name</label><br/>
        <input type="text" style={{border:"1px #8b1a1a solid",height:"5vh",width:"95%",marginTop:"-5%",color:"#8b1a1a"}} required/></Box>
         <Box sx={{display:"flex",flexDirection:"column"}}>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",color:"#8b1a1a"}} for="name">Last Name</label><br/>
        <input type="text" style={{border:"1px #8b1a1a solid",height:"5vh",width:"95%",marginTop:"-5%",color:"#6a1111ff"}} required/></Box>
        </Box>
      <Box sx={{display:"flex",flexDirection:"row",gap:"1rem"}}>
            <Box sx={{display:"flex",flexDirection:"column"}}>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",color:"#8b1a1a"}} for="name">Email</label><br/>
        <input type="email" style={{border:"1px #8b1a1a solid",height:"5vh",width:"95%",marginTop:"-5%",color:"#8b1a1a"}} required/></Box>
         <Box sx={{display:"flex",flexDirection:"column"}}>
        <label style={{fontFamily:"inter",fontSize:"16px",fontWeight:"600",color:"#8b1a1a"}} for="name">Phone</label><br/>
        <input type="tel" style={{border:"1px #8b1a1a solid",height:"5vh",width:"95%",marginTop:"-5%",color:"#8b1a1a"}} required/></Box>
        </Box>
         </form>
          <Typography sx={{color:"#8b0000",fontFamily:"Inter",fontSize:"14px",fontWeight:"600",whiteSpace:"wrap"}}>
                Which program are you interested in applying for?
            </Typography>
            <form>
  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="International Business"/> International Business
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="Finance"/> Finance
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="Computer Science"/> Computer Science
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="Software Development"/> Software Development
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="BBA Supply Chain"/> BBA Supply Chain
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="BBA Marketing"/> BBA Marketing
  </label><br/>

  <label style={{color:"#8b1a1a",fontFamily:"inter",fontSize:"16px",fontWeight:"600"}}>
    <input type="checkbox" name="program" value="Data Science"/> Data Science
  </label><br/>

        <Button variant='contained'   sx={{border:"1px #8b1a1a solid",ntFamily:"inter",fontSize:"16px",fontWeight:"600",backgroundColor:"#8b1a1a",color:"white",marginLeft:"70%",width:"20%"}}>Send</Button>
</form>
  
        </Box>
    </Box>
</Box>
    )
}
export default Location;