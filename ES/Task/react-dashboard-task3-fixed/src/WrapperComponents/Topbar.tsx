import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Avatar,
  Typography,
  Badge,
  MenuItem,
  Select,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function Topbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "#ffffff",
        color: "#333",
        borderBottom: "1px solid #eee",
        px: 3,
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* LEFT SIDE */}
        <Box display="flex" alignItems="center">
          <IconButton>
            <MenuIcon sx={{ fontSize: 24, color: "#333" }} />
          </IconButton>
        </Box>

        {/* CENTER SEARCH BAR */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            background: "#f1f3f6",
            px: 2,
            py: 0.8,
            borderRadius: "30px",
            width: 320,
            border: "1px solid #e0e0e0",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <SearchIcon sx={{ color: "#9aa0a6", fontSize: 18, mr: 1 }} />
          <InputBase
            placeholder="Search"
            sx={{ fontSize: 14, width: "100%" }}
          />
        </Box>

        {/* RIGHT SIDE (unchanged) */}
        <Box display="flex" alignItems="center" gap={3}>
          <Badge badgeContent={6} color="error">
            <NotificationsIcon sx={{ color: "#4880ff", fontSize: 24 }} />
          </Badge>

          <img
            src="https://flagcdn.com/w40/gb.png"
            alt="flag"
            style={{ width: 28, borderRadius: 4 }}
          />

          <Select defaultValue="English" variant="standard" disableUnderline>
            <MenuItem value="English">English</MenuItem>
            <MenuItem value="Spanish">Spanish</MenuItem>
            <MenuItem value="Hindi">Hindi</MenuItem>
          </Select>

          <Box display="flex" alignItems="center" gap={1}>
            <Avatar
              src="https://i.pravatar.cc/150?img=47"
              sx={{ width: 35, height: 35 }}
            />
            <Box>
              <Typography fontSize={14} fontWeight={600}>
                Moni Roy
              </Typography>
              <Typography fontSize={12} color="gray">
                Admin
              </Typography>
            </Box>
            <KeyboardArrowDownIcon />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
