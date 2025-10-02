import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

function Video() {
  const videos = [
   {
  id: 1,
  thumbnail: "https://img.youtube.com/vi/wZ5z7OcvTXk/maxresdefault.jpg",
  link: "https://www.youtube.com/shorts/wZ5z7OcvTXk?feature=share",
},

    {
      id: 2,
      thumbnail: "https://img.youtube.com/vi/u3V-F7zoILg/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/u3V-F7zoILg?feature=share",
    },
    {
      id: 3,
      thumbnail: "https://img.youtube.com/vi/iFUwCLQHb2M/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/iFUwCLQHb2M?feature=share",
    },
     {
      id: 4,
      thumbnail: "https://img.youtube.com/vi/iFUwCLQHb2M/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/iFUwCLQHb2M?feature=share",
    }, {
      id: 5,
      thumbnail: "https://img.youtube.com/vi/YXZSUgaiv3Q/maxresdefault.jpg",
      link: "https://www.youtube.com/watch?v=YXZSUgaiv3Q&pp=ygUobmF0aW9uYWwgaW5zdGl0dXRlIG9mIHRlY2hub2xvZ3kgbGFob3JlIA%3D%3D",
    }, {
      id: 6,
      thumbnail: "https://img.youtube.com/vi/MkUYbCHF/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/MkUYbCHF_3s",
    }, {
      id: 7,
      thumbnail: "https://img.youtube.com/vi/Ow17bNNhW64/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/Ow17bNNhW64?feature=share",
    },
     {
      id: 8,
      thumbnail: "https://img.youtube.com/vi/XN6CGfoqrpQ/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/XN6CGfoqrpQ?feature=share",
    },
     {
      id: 9,
      thumbnail: "https://img.youtube.com/vi/REA3XFwxgt0/maxresdefault.jpg",
      link: "https://youtu.be/REA3XFwxgt0",
    },
     {
      id: 10,
      thumbnail: "https://img.youtube.com/vi/DhsMLKUfUUI/maxresdefault.jpg",
      link: "https://www.youtube.com/shorts/DhsMLKUfUUI?feature=share",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        overflowX: "auto",
        gap: 2,
        p: 2,
        marginBottom:"5%"
      }}
    >
      {videos.map((video) => (
        <Box
          key={video.id}
          sx={{
            position: "relative",
            minWidth: "300px",
            height: "180px",
            flexShrink: 0,
            scrollSnapAlign: "start",
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          {/* Thumbnail */}
          <img
            src={video.thumbnail}
            alt="Video thumbnail"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Play button overlay */}
          <IconButton
            onClick={() => window.open(video.link, "_blank")}
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "white",
              fontSize: "60px",
              backgroundColor: "rgba(0,0,0,0.4)",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
            }}
          >
            <PlayCircleIcon sx={{ fontSize: 60 }} />
          </IconButton>
        </Box>
      ))}
    </Box>
  );
}

export default Video;
