import React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import fatima from '../assests/fatima.mp4';
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Chat from "./chat";
function Hero() {
  const [showPage,setShow]=useState(false);
  const handleClick=()=>{setShow((prev)=>!prev);
 }
  return (
    <Box    sx={{
        position: "relative" }}>   
      <video
        autoPlay
        loop
        muted
        style={{width:"100%",height:"100%",objectFit:"cover"}}>
        <source src={fatima} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <Box  sx={{position: "absolute",  top: 0,left: 0,width: "100%", height: "100%", display: "flex",flexDirection: "column",justifyContent: "center", alignItems: "center",color: "white",textAlign: "center",}}>
        <Typography sx={{color:"white",fontFamily:"Poppins",fontSize:{lg:"62px",sm:"50px",xs:"40px",md:"50px"},fontWeight:"800"}}>
            Welcome TO The </Typography>
        <Typography sx={{color:"#800000",fontFamily:"Poppins",fontSize:{lg:"62px",sm:"50px",xs:"40px",md:"40px"},fontWeight:"800"}}>
            NATIONAL INSTITUTE OF TECHNOLOGY</Typography>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"5%",paddingBottom:"2%"}}>
                                <Button variant="contained" sx={{backgroundColor:"#FFCC00",color:"#800000",padding:"0.5%",fontFamily:"Inter",fontSize:{lg:"36px",sm:"18px",xs:"18px",md:"20px"},fontWeight:"700",width:"27vw",height:"8vh"}}>Classes Start in</Button>
            <Button variant="contained" sx={{backgroundColor:"rgb(158,0,3)",color:"white",padding:"0.5%",fontFamily:"Inter",fontSize:{lg:"36px",sm:"18px",xs:"18px",md:"20px"},fontWeight:"700",width:"27vw",height:"8vh"}}>OCTOBER 2025</Button>
            </Box>
             <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"5%"}}>
                                <Button variant="contained" sx={{backgroundColor:"#800000",color:"white",padding:"0.5%",fontFamily:"Inter",fontSize:{lg:"20px",sm:"16px",xs:"16px",md:"18px"},fontWeight:"600",width:"20vw",height:"6vh"}}>SCHEDULE A WALK-IN</Button>
            <Button variant="contained" sx={{backgroundColor:"rgb(158,0,3)",color:"white",padding:"0.5%",fontFamily:"Inter",fontSize:{lg:"20px",sm:"16px",xs:"16px",md:"18px"},fontWeight:"600",width:"20vw",height:"6vh"}}>START APPLICATION</Button>
            </Box>
            <Box >
 <Button onClick={handleClick}  variant="contained" startIcon={<AutoAwesomeIcon />} sx={{backgroundColor:"rgb(158,0,3)", color:"white",padding:"0.5%",fontFamily:"Inter",fontSize:{lg:"20px",sm:"16px",xs:"16px",md:"18px"},fontWeight:"600",width:"13vw",position:"fixed",left:"80vw",height:"8vh",borderRadius:"25px"}}>Get In Touch</Button>
            </Box>
      </Box>

{showPage && (
  <Box
    sx={{
      position: "fixed",
      bottom: "30vh", 
      left: "46vw",
      width: { lg: "100vw", md: "35vw", sm: "50vw", xs: "80vw" },
      maxHeight: "90vh",
      overflowY: "auto", 
  
    }}
  >
    <Chat onClose={handleClick} />
  </Box>
  )
}
    </Box>

)}

export default Hero;
