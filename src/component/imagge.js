import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import acha from "../assests/images/acha.png";
import ahoo from '../assests/images/ahoo.png';
import Button from '@mui/material/Button';
import asuf from '../assests/images/asuf.png';
function Imagge(){
    return(
        <Box sx={{display:"flex",flexDirection:{lg:"row",md:"row",sm:"column",xs:"column"},marginBottom:"3%",justifyContent:"flex-start"}}>
<Box sx={{display:"flex",flexDirection:"column",width:"50%",backgroundColor:"#800000",padding:"2%"}}>
<Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-around"}}>
    <img src={acha} style={{width:"250px",height:"200px"}} alt="acha"/>
    <img src={ahoo} style={{width:"300px",height:"200px"}} alt="ahoo"/>
</Box>
<Typography sx={{color:"white",marginLeft:"12%",marginTop:"-8%",fontFamily:"inter",fontSize:"25px",fontWeight:"700"}}>
    is Powered by 
</Typography>
<Typography sx={{color:"rgb(255,194,7)",marginLeft:"12%",fontFamily:"inter",fontSize:"32px",fontWeight:"700"}}>
ARIZONA STATE UNIVERSITY
</Typography>
<Typography sx={{color:"white",marginLeft:"12%",marginTop:"3%",fontFamily:"inter",fontSize:"14px",marginRight:"10%",fontWeight:"500"}}>
Partnering with Arizona State University (ASU), the most innovative university in the U.S. for 10 consecutive years (2016 - 2025) as ranked by U.S. News & World Report, we are committed to excellence in education and research.</Typography>
<Typography sx={{color:"white",marginTop:"3%",marginLeft:"12%",fontFamily:"inter",fontSize:"14px",marginRight:"10%",fontWeight:"500"}}>
    ASU is a comprehensive public research university, measured not by whom it excludes, but by whom it includes and how they succeed; advancing research and discovery of public value; and assuming fundamental responsibility for the economic, social, cultural and overall health of the communities it serves.
</Typography>
<Button component="a" href="https://www.nit.edu.pk/asu" sx={{marginBottom:"3%",color:"#8b1a1a",backgroundColor:"rgb(255,198,7)",marginTop:"4%",marginLeft:"12%",padding:"1.5%",fontFamily:"inter",fontSize:"14px",marginRight:"10%",fontWeight:"700",width:"20%","&:hover":{backgroundColor:"white"}}}>
Learn More
</Button>
</Box>
<Box>
    <img src={asuf} alt="asuf" style={{width:"50vw",height:"77.8vh"}}/>
</Box>

        </Box>
    )
}
export default Imagge;