import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
function About(){
    
    return(
  <Box sx={{backgroundColor:"#fff8e7",padding:"1%"}}>
<Box>
<Typography sx={{color:"#0d47a1",textAlign:"center",fontFamily:"Poppins",fontSize:"30px",fontWeight:"900" }}>About Our Startup</Typography>
<Typography sx={{color:"#424242",textAlign:"center",fontFamily:"Inter",fontSize:"18px",fontWeight:"400",paddingLeft:"10%",paddingRight:"10%",marginTop:"1%" }}>
   We are a team of innovators, creators, and problem-solvers dedicated to building technology that transforms businesses. From humble beginnings, we’ve grown into a startup that delivers scalable solutions for clients worldwide.</Typography>
<Button variant='contained' sx={{backgroundColor:"#ff7a29",paddingLeft:"3%",paddingRight:"3%",color:"#ffffff",marginLeft:{lg:"43%",md:"40%",sm:"40%",xs:"35%"},marginTop:"1%",fontFamily:"Inter",fontSize:"16px",fontWeight:"500","&:hover":{backgroundColor:" #0a3577 "}}}>Learn More</Button>
</Box>
<Box sx={{marginTop:"1%"}}>
<Typography sx={{color:"#0d47a1",textAlign:"center",fontFamily:"Poppins",fontSize:"30px",fontWeight:"900" }}>Our Mission</Typography>
<Typography sx={{color:"#424242",textAlign:"center",fontFamily:"Inter",fontSize:"18px",fontWeight:"400",paddingLeft:"10%",paddingRight:"10%",marginTop:"1%" }}>
 To empower businesses with innovative digital solutions that drive growth and efficiency. We focus on creating technology that simplifies complex processes and delivers real impact.</Typography>
<Button variant='contained' sx={{backgroundColor:"#ff7a29",paddingLeft:"3%",paddingRight:"3%",color:"#ffffff",marginLeft:{lg:"43.5%",md:"40%",sm:"40%",xs:"35%"},marginTop:"1%",fontFamily:"Inter",fontSize:"16px",fontWeight:"500","&:hover":{backgroundColor:" #0a3577 "}}}>Our Goals</Button>
</Box>
<Box sx={{marginTop:"1%"}}>
<Typography sx={{color:"#0d47a1",textAlign:"center",fontFamily:"Poppins",fontSize:"30px",fontWeight:"900" }}>Our Vision</Typography>
<Typography sx={{color:"#424242",textAlign:"center",fontFamily:"Inter",fontSize:"18px",fontWeight:"400",paddingLeft:"10%",paddingRight:"10%",marginTop:"1%" }}>
To become a leading startup recognized for innovation, reliability, and customer success. We envision a world where technology seamlessly supports every business’s journey to growth.
</Typography>
<Button variant='contained' sx={{backgroundColor:"#ff7a29",paddingLeft:"3%",paddingRight:"3%",color:"#ffffff",marginLeft:{lg:"43.5%",md:"40%",sm:"40%",xs:"35%"},marginTop:"1%",fontFamily:"Inter",fontSize:"16px",fontWeight:"500","&:hover":{backgroundColor:" #0a3577 "}}}>See Future</Button>
</Box>
<Box sx={{marginTop:"1%"}}>
<Typography sx={{color:"#0d47a1",textAlign:"center",fontFamily:"Poppins",fontSize:"30px",fontWeight:"900" }}>Meet the Team</Typography>
<Typography sx={{color:"#424242",textAlign:"center",fontFamily:"Inter",fontSize:"18px",fontWeight:"400",paddingLeft:"10%",paddingRight:"10%",marginTop:"1%" }}>
    Our talented team of engineers, designers, and strategists work together to deliver cutting-edge solutions. We believe in collaboration, creativity, and continuous learning to keep pushing boundaries.
</Typography>
<Button variant='contained' sx={{backgroundColor:"#ff7a29",paddingLeft:"1.5%",paddingRight:"1.5%",color:"#ffffff",marginLeft:{lg:"43.5%",md:"40%",sm:"40%",xs:"35%"},marginTop:"1%",fontFamily:"Inter",fontSize:"16px",fontWeight:"500","&:hover":{backgroundColor:" #0a3577 "}}}>Join For Update</Button>
</Box>
        </Box>
    )
}
export default About;