import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import time from '../assests/images/time.png';
import gulf from '../assests/gulf.png';
import news from '../assests/news.png';
function News(){
    return(
        <Box sx={{backgroundColor:"white",paddingBottom:"3%"}}>
            <Box sx={{color:"#8b1a1a",fontFamily:"Poppins",fontSize:"45px",fontWeight:"800",}}>
                <Typography sx={{textAlign:"center",marginTop:"-6%",fontFamily:"Poppins",fontSize:"52px",fontWeight:"800"}}>NIT in the NEWS</Typography>
            </Box>
            <Box sx={{display:"flex",flexDirection:{lg:"row",md:"row",sm:"column",xs:"column"},justifyContent:"space-evenly",margin:"5%",gap:"0.5rem"}}>
                <Paper sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",width:{lg:"25%",md:"25%",sm:"50%",xs:"50%"},height:"5%",boxShadow:"8"}}>
                    <Box sx={{paddingLeft:"2%",paddingRight:"3%",paddingTop:"2%",paddingBottom:"22%"}}>
 <Typography sx={{textAlign:"center",fontFamily:'sans-serif',fontSize:"18px",fontWeight:"400",color:"#333333",marginTop:"20%"}}>THE</Typography>
  <Typography sx={{textAlign:"center",fontFamily:"sans-serif",fontSize:"45px",fontWeight:"800",color:"#333333",marginTop:"-4%"}}>NATION</Typography></Box>

 <Typography component="a" href="https://www.nation.com.pk/26-Jul-2025/pakistan-us-partnership-in-higher-education-takes-major-leap-forward-with-launch-of-nit" sx={{fontFamily:"Inter",textAlign:"start",textDecoration:"underline",color:"white",fontSize:"25px",fontWeight:"700",backgroundColor:"#800000",paddingBottom:"21%",paddingTop:"4%",paddingLeft:"6%",paddingRight:"1%"}}>
    Pakistan-US partnership in higher education</Typography>
                </Paper>
          
                       <Paper sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",width:{lg:"25%",md:"25%",sm:"50%",xs:"50%"},height:"5%",boxShadow:"8",}}>
                    <Box sx={{paddingLeft:"2%",paddingRight:"3%",paddingTop:"2%",paddingBottom:"22%",borderRight:"3px solid black",borderLeft:"3px solid black",borderTop:"3px solid lightgray"}}>
<img src={time} alt="time" style={{width:"250px",marginTop:"15%",marginLeft:"5%",marginRight:"5%",height:"70px"}}/></Box>
 <Typography  component="a" href="https://dailytimes.com.pk/1343243/us-pakistan-partnership-in-higher-education-takes-a-major-leap-forward/" sx={{fontFamily:"Inter",textAlign:"start",textDecoration:"underline",backgroundColor:"white",marginTop:"-2%",fontSize:"20px",fontWeight:"700",color:"#9e1c1c",paddingBottom:"27%",paddingTop:"4%",paddingLeft:"6%",paddingRight:"1%"}}>
    US-Pakistan<br/> partnership in higher education takes a major leap</Typography>
                </Paper>

                 <Paper sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",width:{lg:"25%",md:"25%",sm:"50%",xs:"50%"},height:"5%",boxShadow:"8"}}>
                    <Box sx={{paddingLeft:"2%",paddingRight:"3%",paddingTop:"2%",paddingBottom:"22%",}}>
<img src={gulf} alt="time" style={{width:"280px",marginTop:"15%",marginLeft:"5%",marginRight:"5%",height:"70px"}}/></Box>
 <Typography component="a" href="https://gulfnews.com/world/asia/pakistan/arizona-state-university-partners-with-pakistan-to-launch-national-institute-of-technology-1.500215569" sx={{fontFamily:"Inter",textAlign:"start",textDecoration:"underline",color:"white",marginTop:"-8%",fontSize:"20px",fontWeight:"700",backgroundColor:"#800000",paddingBottom:"7%",paddingTop:"4%",paddingLeft:"6%",paddingRight:"1%"}}>
    Arizona State<br/> University partners<br/> with Pakistan to <br/>launch National<br/> Institute<br/> of Technology</Typography>
                </Paper>

                      <Paper sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",width:{lg:"25%",md:"25%",sm:"50%",xs:"50%"},height:"5%",boxShadow:"8"}}>
                    <Box sx={{paddingLeft:"2%",paddingRight:"3%",paddingTop:"2%",paddingBottom:"22%",}}>
<img src={news} alt="time" style={{width:"280px",marginTop:"15%",marginLeft:"5%",marginRight:"5%",height:"70px"}}/></Box>
 <Typography component="a" href="https://e.thenews.com.pk/detail?id=420762" sx={{fontFamily:"Inter",textAlign:"start",textDecoration:"underline",backgroundColor:"white",marginTop:"5%",fontSize:"20px",borderRight:"2px solid #800000",borderLeft:"2px solid #800000",borderBottom:"2px solid #800000",fontWeight:"700",color:"#9e1c1c",paddingBottom:"20%",paddingTop:"4%",paddingLeft:"6%",paddingRight:"1%"}}>
Pakistan, US launch<br/> National Institute of Technology</Typography>
                </Paper>         

            </Box>

        </Box>
    )
}
export default News;