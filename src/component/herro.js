import * as React from  "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Fade from "@mui/material/Fade";

function Herro(){
      const [show, setShow] = React.useState(false);

    return(
        <Box sx={{backgroundColor:"#FDEDED",display:"flex",justifyContent:"space-evenly",gap:"0.5%",marginBottom:"10%",marginTop:"2%"}}>
<Box sx={{backgroundColor:"#d0a2a2ff",marginLeft:"3%",marginRight:"2%",padding:"5%",display:"flex",flexDirection:"column",justifyContent:"flex-start",width:"50%"}}>
               <Fade in={true} timeout={3000}>
    <Box sx={{backgroundColor:"#A4343A",padding:"1%",display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"7%"}}>
    <Typography sx={{color:"white",fontFamily:"inter",fontSize:"30px",fontWeight:"400"}}>01.</Typography>
    <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"30px",fontWeight:"800"}}>Pakistan's First University Powered by Arizona State University - A Leading Global Name in Education</Typography>
</Box>
</Fade>
    <Box sx={{backgroundColor:"#8B0000",padding:"1%",display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"5%",paddingLeft:"7%"}}>
    <Typography sx={{color:"white",fontFamily:"inter",fontSize:"30px",fontWeight:"400"}}>02.</Typography>
    <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"30px",fontWeight:"800"}}>Lahore's Second University Holding a Federal Charter</Typography>
</Box>
<Fade in={true} timeout={3000}>

   <Box sx={{backgroundColor:"#9B0000",padding:"1%",display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"7%"}}>
    <Typography sx={{color:"white",fontFamily:"inter",fontSize:"30px",fontWeight:"400"}}>03.</Typography>
    <Typography sx={{color:"white",fontFamily:"Inter",fontSize:"30px",fontWeight:"800"}}>State of the Art Purpose-Built Campus</Typography>
</Box>
</Fade>
</Box>

<Box sx={{backgroundColor:"#FDEDED",marginLeft:"3%",marginRight:"2%",padding:"5%",display:"flex",flexDirection:"column",justifyContent:"flex-start",width:"50%"}}>
    <Box sx={{backgroundColor:"#fdeded",padding:"1%",display:"flex",flexDirection:"column",justifyContent:"flex-start",padding:"7%"}}>
    <Typography sx={{color:"#800000",fontFamily:"Poppins",fontSize:"30px",fontWeight:"800",whiteSpace:"wrap",marginTop:"-5%"}}>
NATIONAL INSTITUTE OF TECHNOLOGY</Typography>
    <Typography sx={{color:"#333333",fontFamily:"Inter",fontSize:"18px",fontWeight:"400"}}>
      The <strong>National Institute of Technology (NIT)</strong> is a student-centric university dedicated to preparing <strong>Pakistani</strong> and <strong>international students</strong> to compete globally by offering a high-caliber <strong>American curriculum</strong> and <strong>learning experience</strong> powered by <strong>Arizona State University</strong>, while embracing local values and culture, achieving global <strong>academic excellence</strong>, forging strong industry linkages, and shaping individuals who thrive in the ever-evolving landscape of industries and global markets as <strong>first-principles</strong> thinkers, <strong>self-learners</strong>, and <strong>self-starters</strong>.
<br/>  <br/>NIT, Pakistan’s premier American-affiliated university, will launch in <strong>October 2025</strong>, following the awarding of its Federal Charter.
<br/>  <br/>Located in Lahore, the institute will open with two inaugural faculties—the <strong>School of Management Sciences</strong> and the <strong> School of Data Sciences and Information Technology</strong>—and will begin accepting applications from <strong>May 19, 2025.</strong>
        </Typography>
</Box>
</Box>

        </Box>
    )
}
export default Herro;