import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Ad from '../assests/images/Ad.png';
function Federal(){
    return(
        <Box sx={{backgroundColor:"white",display:"flex",flexDirection:"row",padding:"0.2%"}}>
<Box sx={{backgroundColor:"#8b0000",color:"white",width:"50%",padding:"7%"}}>
    <Typography sx={{fontFamily:"Poppins",fontSize:"50px",fontWeight:"900",paddingLeft:"10%"}}>
FEDERAL<br/>CHARTER
    </Typography>
     <span style={{backgroundColor:"white",display:"inline-block",width:"30%",height:"0.5px",marginLeft:"14%",fontSize:"40px",fontWeight:"800"}}>
    </span>
</Box>
<Box sx={{backgroundColor:"white",color:"black",width:"50%",padding:"3%",display:"flex",flexDirection:"column",gap:"1rem"}}>
<img src={Ad} style={{width:"20%"}} alt="icon"/>
   <Typography sx={{fontFamily:"Inter",fontSize:"14px",fontWeight:"500",width:"85%",lineHeight:"3.5vh"}}>
   The federal charter granted for the establishment of the National Institute of Technology (NIT) on January 25, 2025, marks a pivotal milestone in advancing higher education and technological innovation in Pakistan. This charter not only grants academic, financial, and administrative autonomy to NIT but also enables it to develop cutting-edge curricula, foster research, and establish collaborations with global institutions. By laying a strong legal and governance framework, the charter ensures that NIT can operate with excellence, attract top faculty, and provide world-class education to students, equipping them with the skills needed to thrive in a rapidly evolving digital economy. 
    </Typography>
</Box>
        </Box>
    )
}
export default Federal;