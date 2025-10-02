import * as React from 'react';
import Box from '@mui/material/Box';
import barr from '../assests/leader/barr.png';
import awa from '../assests/images/awa.png';
import Typography from '@mui/material/Typography';
import jahan from '../assests/images/jahan.png';
import cargi from '../assests/leader/CAGRI.png';
import rick from '../assests/leader/rick.png';
import ay from '../assests/leader/ay.png';
import alan from '../assests/leader/alan.png';
import sah from '../assests/leader/sah.png';
import raf from '../assests/leader/raf.png';
function Awan(){
    return(
        <Box>
        <Typography sx={{marginTop:"3%",color:"#800000",fontFamily:"Poppins",fontWeight:"800",fontSize:"45px",textAlign:"center"}}>LeaderShip</Typography>
       <span style={{backgroundColor:"#800000",width:"5%",height:"4px",display:"inline-block",marginLeft:"48%"}}></span>
        <Box sx={{padding:"3%",display:"flex",flexDirection:"row",justifyContent:"space-evenly"}}>
        <Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={barr} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>VICE - CHANCELLOR</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>DR FAISAL BARI</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>Dr. Faisal Bari, a Rhodes Scholar, holds a BA from Oxford and a PhD in Economics from McGill. He has served as Dean at LUMS, and is now Vice Chancellor of NIT Lahore, where he continues to influence education policy and bridge academia with industry.</Typography>
</Box>

    <Box sx={{padding:"0.5%",display:"flex",width:"30%",paddingBottom:"3%",flexDirection:"column",justifyContent:"flex-start",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={awa} alt="hrllo"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>FOUNDER & CHANCELLOR</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>MUHAMMAD SHAHZEB AWAN</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
    Shahzeb Shabbir, Founder and Chancellor of NIT, holds an LLB (Hons) from the University of London and leads Shabbir & Sagheer Educational Services. Inspired by his father’s legacy, he is launching Pakistan’s first AI-focused university powered by Arizona State University in 2025.
    </Typography>
</Box>

<Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={jahan} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>VICE - CHANCELLOR</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>JAHANZEB BURANA</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
    Jahanzeb Burana is an entrepreneur and Harvard MBA, co-founder of Hoopoe, and a founding board member of NIT Lahore. Former CEO of PBIT, he now contributes to education and investment policy through roles in the GCC and Pakistan’s Task Force on FDI.
   </Typography>
</Box>
      </Box> 

        <Box sx={{padding:"3%",marginTop:"-3.6%",display:"flex",flexDirection:"row",justifyContent:"space-evenly"}}>
        <Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={rick} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>Dr. RICK SHANGRAW</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
    Dr. Rick Shangraw, President of Cintana Education, is a global leader in higher education transformation. He previously led ASU Enterprise Partners, managing $1.5B in assets, and ASU’s research enterprise, securing $1.2B in funding—helping ASU earn recognition as the #1 Most Innovative University in the U.S.​
   </Typography>
   </Box>
    <Box sx={{padding:"0.5%",display:"flex",width:"30%",paddingBottom:"3%",flexDirection:"column",justifyContent:"flex-start",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={cargi} alt="hrllo"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>Dr. CAGRI BAGCIOGLU</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
Dr. Bagcioglu, a visionary in global higher education, has led major international university expansions. As Laureate Turkey CEO, he transformed Istanbul Bilgi University. Now at Cintana Education, he drives global growth through academic scaling, international strategy, and policy-based initiatives.    </Typography>
</Box>

<Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={ay} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>AYESHA CHAUDARY</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
Aysha Chowdhry, Senior Advisor at The Asia Group, is a global investment and U.S. policy expert specializing in U.S.–South Asia economic ties and GCC investment. She has advised Fortune 50 CEOs and policymakers, with prior roles at RHGM and the U.S. Senate Foreign Relations Committee.   </Typography>
</Box>
      </Box>       
      
 <Box sx={{padding:"3%",marginTop:"-3.6%",display:"flex",flexDirection:"row",justifyContent:"space-evenly"}}>
        <Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={alan} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>ALAN DIAZ</Typography>
         <Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
 Alan Diaz, Managing Partner at Edscope Ltd and Senior Advisor at Cintana Education, is a Cambridge graduate and global investment strategist. Formerly SVP at Laureate Education, he led multi-billion-dollar international education investments, advancing institutional growth, financial sustainability, and academic excellence across four continents. 
   </Typography>

​</Box>

    <Box sx={{padding:"0.5%",display:"flex",width:"30%",paddingBottom:"3%",flexDirection:"column",justifyContent:"flex-start",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={sah} alt="hrllo"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>Dr. SAAHIR SHAFI</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
Dr. Saahir Shafi, Associate Professor at CSU Dominguez Hills, is a leading expert in health policy, governance networks, and public administration. A former Board Member of ASPA, she advances policy-driven solutions for modern governance and holds a Ph.D. from Pennsylvania State University.​
 </Typography>
</Box>

<Box sx={{padding:"0.5%",display:"flex",flexDirection:"column",paddingBottom:"3%",justifyContent:"flex-start",width:"30%",gap:"0.5rem",backgroundColor:"rgb( 223, 191, 191)"}}>
            <img src={raf} alt="hello"/>
            <Typography sx={{color:"#800000",marginTop:"1.5%",fontFamily:"inter",fontSize:"16px",fontWeight:"600",marginLeft:"2%"}}>BOARD OF GOVERNORS</Typography>
         <Typography sx={{color:"#800000",fontFamily:"inter",fontSize:"18px",fontWeight:"700",marginLeft:"2%"}}>Rafique Buriro</Typography>
<Typography sx={{color:"black",fontFamily:"inter",fontSize:"14px",fontWeight:"300",marginLeft:"2%"}}>
    Mr. Rafique Buriro, Additional Secretary at Pakistan's Ministry of IT, is a senior Pakistan Administrative Service officer with vast experience in federal and provincial roles. He’s led key departments, managed World Bank/USAID projects, and holds master’s degrees in Public Policy, Economics, and English. He is also a published writer.
    </Typography>
</Box>
      </Box>       

        </Box>
    )
}
export default Awan;