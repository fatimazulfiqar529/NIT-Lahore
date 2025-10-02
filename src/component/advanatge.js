import * as React from  "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import dip from '../assests/leader/dip.png';
import cam from '../assests/leader/cam.png';
import deg from '../assests/leader/deg.png';
import classs from '../assests/leader/class.png';
import pta from '../assests/leader/pta.png';
import firs from '../assests/leader/firs.png';
import { useState } from "react";
function Advanatge(){
    const[show,setShow]=useState(false);
 const handleClick=()=>{
    setShow((prev)=>!prev)

 };
    const[sho,setSho]=useState(false);
 const handleClickk=()=>{
    setSho((prev)=>!prev);
 };
    const[sh,setSh]=useState(false);
 const handleClickkk=()=>{
    setSh((prev)=>!prev);
 };

    return(
        <Box>
        <Box sx={{marginTop:"3%",textAlign:"start",paddingLeft:"18%",marginBottom:"3%"}}>
<Typography sx={{color:"#800000",fontFamily:"Poppins",fontWeight:"800",fontSize:"35px",}}>
NIT ADVANTAGE</Typography>
<Typography sx={{color:"black",fontFamily:"Inter",fontWeight:"300",fontSize:"12px",width:"50%"}}>
NIT, Pakistan’s first American university, officially brings Arizona State University’s world-class education to the country.Powered by ASU - ranked No. 1 for innovation for 10 consecutive years - NIT offers a transformative learning experience modelled on American standards
</Typography>
 </Box>
<Box sx={{margin:"3%",backgroundColor:"rgba(244, 229, 229, 1)",display:"flex",flexDirection:"column",justifyContent:"space-evenly",gap:"0.5rem"}}>
   <Box sx={{display:"flex",flexDirection:"row",gap:"1rem",paddingLeft:"15%",paddingRight:"8%",paddingTop:"2%",paddingBottom:"2%",}}>
<Box 
  onClick={handleClick} sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%", width:"28%", height:"45vh", position:"relative" }}>
  {show ? (
    <Typography sx={{ color:"WHITE", fontFamily:"Inter", fontWeight:"300", fontSize:"12px",textAlign:"center",paddingTop:"40%"}}>
      Students at the National Institute of Technology can unlock direct pathways 
      to U.S. work visas through the Optional Practical Training (OPT) program, 
      gaining the opportunity to acquire up to three years of valuable work 
      experience in the United States.
    </Typography>
  ) : (
    <>
      <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
        DIRECT ROUTE TO U.S. EMPLOYMENT
      </Typography>
      <img src={firs} alt="first" style={{width:"40vw",marginTop:"-60%",marginLeft:"22%"}}/>
    </>
  )};
</Box>


      <Box onClick={handleClickk} sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%",width:"28%",height:"45vh",}}>
        {sho ? (
    <Typography sx={{ color:"WHITE", fontFamily:"Inter", fontWeight:"300", fontSize:"12px", textAlign:"center", paddingTop:"40%"}}>
  WORLD-CLASS EDUCATION  
  At NIT, students gain a globally recognized education...
</Typography>

        ):(
            <>
        <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
            WORLD-CLASS EDUCATION
        </Typography>
        <img src={deg} alt="first" style={{marginLeft:"10%",marginTop:"10%",width:"17vw"}}/>
        </>
        )}
    </Box>

      <Box  onClick={handleClickkk} sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%",width:"28%",height:"45vh",}}>
          {sh ? (
    <Typography sx={{ color:"WHITE", fontFamily:"Inter", fontWeight:"300", fontSize:"12px",textAlign:"center",paddingTop:"40%"}}>
      Students at the National Institute of Technology can unlock direct pathways 
      to U.S. work visas through the Optional Practical Training (OPT) program, 
      gaining the opportunity to acquire up to three years of valuable work 
      experience in the United States.
    </Typography>
  ) : (
    <>
        <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
              CUTTING-EDGE CAMPUS
        </Typography>
        <img src={cam} alt="first" style={{width:"18vw",marginTop:"-80%",marginLeft:"-3%"}}/>
        </>
  )}
    </Box>
</Box>
   <Box  sx={{display:"flex",flexDirection:"row",gap:"1rem",paddingLeft:"15%",paddingRight:"8%",paddingTop:"2%",paddingBottom:"2%",}}>
    
            <Box sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%",width:"28%",height:"45vh",}}>
        <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
            COMPREHENSIVE UNIVERSITY
        </Typography>
        <img src={pta} alt="first" style={{width:"800px",marginTop:"-270%",marginLeft:"22%"}}/>
    </Box>

      <Box sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%",width:"28%",height:"45vh",}}>
        <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
            BEST IN-CLASS FACILITIES
        </Typography>
        <img src={classs} alt="first" style={{marginLeft:"23%",marginTop:"-230%",width:"20vw"}}/>
    </Box>

      <Box sx={{display:"flex",flexDirection:"column",backgroundColor:"#800000",padding:"1%",width:"28%",height:"45vh",}}>
        <Typography sx={{color:"WHITE",fontFamily:"Inter",fontWeight:"700",fontSize:"25px"}}>
              DUAL-DEGREE OPPORTUNITY
        </Typography>
        <img src={dip} alt="first" style={{width:"17vw",marginTop:"-220%",marginLeft:"-3%"}}/>
    </Box>
</Box>
</Box>
 </Box>
    )
}
export default Advanatge;