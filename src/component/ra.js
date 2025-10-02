import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Ra = () => {
  return (
    <>
      {/* Card 1 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          flexDirection: "column",
          gap: "0.5rem",
          backgroundColor: "rgb(255,195,5)",
          width: "80%",
          color: "black",
          p: "2rem",
          flex: "0 0 320px",
          "&:hover": { backgroundColor: "rgba(51,42,12,1)", opacity: "1" },
        }}
      >
        <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "28px", lineHeight: "110%" }}>
          A 'top producing' university of elite scholars
        </Typography>
        <Typography sx={{ fontFamily: "inter", textAlign: "right", fontWeight: "800", fontSize: "16px" }}>
          for 10 consecutive years
        </Typography>
      </Box>

      {/* Card 2 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          flexDirection: "column",
          gap: "0.5rem",
          backgroundColor: "rgb(255,195,5)",
          width: "80%",
          color: "black",
          p: "2rem",
          flex: "0 0 320px",
          "&:hover": { backgroundColor: "rgba(51,42,12,1)", opacity: "1" },
        }}
      >
        <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "28px", lineHeight: "110%" }}>
          A <span style={{ fontSize: "32px" }}>top</span> university worldwide for academic reputation
        </Typography>
      </Box>

      {/* Card 3 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          flexDirection: "column",
          gap: "0.5rem",
          backgroundColor: "rgb(255,195,5)",
          width: "80%",
          color: "black",
          p: "2rem",
          flex: "0 0 320px",
          "&:hover": { backgroundColor: "rgba(51,42,12,1)", opacity: "1" },
        }}
      >
        <Typography sx={{ fontFamily: "inter", textAlign: "center", fontWeight: "800", fontSize: "28px", lineHeight: "110%" }}>
          #1 in the U.S. for innovation
        </Typography>
      </Box>
    </>
  );
};

export default Ra;
