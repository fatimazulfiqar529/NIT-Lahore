import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

function Rank() {
  return (
    <Box sx={{ paddingBottom: "5%" }}>
      <Typography
        sx={{
          marginTop: "3%",
          color: "#800000",
          fontFamily: "Poppins",
          fontWeight: "800",
          fontSize: "45px",
          textAlign: "center"
        }}
      >
        ASU RANKINGS
      </Typography>

      {/* Scroll container */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: "0.5rem",
          paddingLeft: "10%",
          paddingRight: "10%",
          width: "100%",
          overflowX: "auto",
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": { height: "8px" },
          "&::-webkit-scrollbar-thumb": {
            background: "#888",
            borderRadius: "10px"
          }
        }}
      >

        {/* CARD 1 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            flexDirection: "column",
            gap: "0.5rem",
            backgroundColor: "rgb(255,195,5)",
            flex: "0 0 25%", // ✅ 4 cards visible
            color: "black",
            paddingLeft: "1%",
            paddingRight: "1%",
            paddingTop: "7%",
            paddingBottom: "12%",
            "&:hover": { backgroundColor: "rgba(51, 42, 12, 1)", opacity: "1" }
          }}
        >
          <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "35px", lineHeight: "110%" }}>
            A 'top producting' university of elite scholars
          </Typography>
          <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "800", fontSize: "18px" }}>
            for 10 consecutive years
          </Typography>
          <Box sx={{ backgroundColor: "black", marginLeft: "31%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white", width: "100%" }}>
              __Lorraine W.Frank Office of
            </Typography>
          </Box>
          <Box sx={{ backgroundColor: "black", marginLeft: "1%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white" }}>
              National Scholarships Advisement, 2023
            </Typography>
          </Box>
        </Box>

        {/* CARD 2 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            flexDirection: "column",
            gap: "0.5rem",
            flex: "0 0 25%",
            backgroundColor: "rgb(255,195,5)",
            color: "black",
            paddingLeft: "1%",
            paddingRight: "1%",
            paddingTop: "7%",
            paddingBottom: "12%",
            "&:hover": { backgroundColor: "rgba(51, 42, 12, 1)", opacity: "1" }
          }}
        >
          <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "35px", lineHeight: "110%" }}>
            A <span style={{ fontSize: "45px" }}>top</span><br /> producting university worldwide for academic reputation
          </Typography>
          <Box sx={{ backgroundColor: "black", marginLeft: "38%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white", width: "100%" }}>
              __Times Higher Education
            </Typography>
          </Box>
          <Box sx={{ backgroundColor: "black", marginLeft: "20%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white" }}>
              World Reputation Rankings, 2022
            </Typography>
          </Box>
        </Box>

        {/* CARD 3 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            flexDirection: "column",
            gap: "0.5rem",
            flex: "0 0 25%",
            backgroundColor: "rgb(255,195,5)",
            color: "black",
            paddingLeft: "1%",
            paddingRight: "1%",
            paddingTop: "7%",
            paddingBottom: "12%",
            "&:hover": { backgroundColor: "rgba(51, 42, 12, 1)", opacity: "1" }
          }}
        >
          <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "35px", lineHeight: "110%", marginTop: "5%" }}>
            <span style={{ fontSize: "100px", paddingLeft: "-10%" }}>#1</span> <br /> in the U.S. for innovation
          </Typography>
          <Box sx={{ backgroundColor: "WHITE", marginLeft: "15%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "14px", color: "black", width: "100%" }}>
              ASU ahead of MIT and Stanford
            </Typography>
          </Box>
          <Box sx={{ backgroundColor: "black", marginLeft: "32%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white", width: "100%" }}>
              __U.S. News & WorldReport,
            </Typography>
          </Box>
          <Box sx={{ backgroundColor: "black", marginLeft: "55%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white" }}>
              10 years, 2016-25
            </Typography>
          </Box>
        </Box>

        {/* CARD 4 */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            flexDirection: "column",
            gap: "0.5rem",
            flex: "0 0 25%",
            backgroundColor: "rgb(255,195,5)",
            color: "black",
            paddingLeft: "1%",
            paddingRight: "1%",
            paddingTop: "7%",
            paddingBottom: "12%",
            "&:hover": { backgroundColor: "rgba(51, 42, 12, 1)", opacity: "1" }
          }}
        >
          <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "50px", lineHeight: "90%" }}>
            ASU <span style={{ fontSize: "35px" }}>a</span> 'Best Busniess School'<br /> <span style={{ fontSize: "35px" }}>in the</span> U.S.
          </Typography>
          <Box sx={{ backgroundColor: "black", marginLeft: "42%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white", width: "100%" }}>
              __The Princeton Review
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            flexDirection: "column",
            gap: "0.5rem",
            flex: "0 0 25%",
            backgroundColor: "rgb(255,195,5)",
            color: "black",
            paddingLeft: "1%",
            paddingRight: "1%",
            paddingTop: "7%",
            paddingBottom: "12%",
            "&:hover": { backgroundColor: "rgba(51, 42, 12, 1)", opacity: "1" }
          }}
        >
          <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "50px", lineHeight: "90%" }}>
            ASU <span style={{ fontSize: "35px" }}>a</span> 'Best Busniess School'<br /> <span style={{ fontSize: "35px" }}>in the</span> U.S.
          </Typography>
          <Box sx={{ backgroundColor: "black", marginLeft: "42%" }}>
            <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "700", fontSize: "12px", color: "white", width: "100%" }}>
              __The Princeton Review
            </Typography>
          </Box>
        </Box>


        <ChevronRightIcon sx={{ color: "white", marginTop: "16%", fontSize: "100px", marginLeft: "-8%" }} />
      </Box>
    </Box>
  );
}

export default Rank;
