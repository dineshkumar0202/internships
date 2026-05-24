import React from "react";
import { Box, Typography, Button, IconButton, Card } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function Header() {
  return (
    <Box width="100%">

      {/* White Rounded Container */}
      <Card
        sx={{
          p: 0,
          borderRadius: "20px",
          boxShadow: "0 6px 25px rgba(0,0,0,0.05)",
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* Banner */}
        <Box
          sx={{
            width: "100%",
            height: 300,
            borderRadius: "20px",
            backgroundColor: "#4f8bff",
            backgroundSize: "cover",
            backgroundBlendMode: "overlay",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: "50px",
            color: "white",
            position: "relative",
          }}
        >
          {/* Left Arrow */}
          <IconButton
            sx={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "white",
              width: 40,
              height: 40,
              borderRadius: "50%",
              "&:hover": { bgcolor: "#eef2ff" },
            }}
          >
            <ChevronLeftIcon sx={{ color: "#3b82f6" }} />
          </IconButton>

          {/* Right Arrow */}
          <IconButton
            sx={{
              position: "absolute",
              right: 60,
              top: "50%",
              transform: "translateY(-50%)",
              bgcolor: "white",
              width: 40,
              height: 40,
              borderRadius: "50%",
              "&:hover": { bgcolor: "#eef2ff" },
            }}
          >
            <ChevronRightIcon sx={{ color: "#3b82f6" }} />
          </IconButton>

          {/* Text */}
         <Box px={5} py={2} columnGap={3}>
             <Typography sx={{ opacity: 0.9, mb: 1, fontSize: 13 }}>
            September 12–22
          </Typography>

          <Typography fontSize={28} fontWeight={700} lineHeight={1.2}>
            Enjoy free home
          </Typography>
          <Typography fontSize={28} fontWeight={700} mb={1} lineHeight={1.2}>
            delivery in this summer
          </Typography>

          <Typography sx={{ opacity: 0.9, mb: 2, fontSize: 14 }}>
            Designer Dresses – Pick from trendy Designer Dress.
          </Typography>

          {/* Button */}
          <Button
            sx={{
              bgcolor: "#ff8a3d",
              color: "white",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              px: 4,
              py: 1.2,
              width: "200px",
              "&:hover": { bgcolor: "#ff7a1c" },
            }}
          >
            Get Started
          </Button>
         </Box>
        </Box>
      </Card>
    </Box>
  );
}
