import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AppsIcon from "@mui/icons-material/Apps";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ViewListIcon from "@mui/icons-material/ViewList";

import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AssignmentIcon from "@mui/icons-material/Assignment";
import GroupIcon from "@mui/icons-material/Group";
import MoneyIcon from "@mui/icons-material/Money";
import ExtensionIcon from "@mui/icons-material/Extension";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import TableChartIcon from "@mui/icons-material/TableChart";

import SettingsIcon from "@mui/icons-material/Settings";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

const sidebarWidth = 250;

export default function Sidebar() {
  const location = useLocation(); // detect current page

  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { label: "Products", icon: <AppsIcon />, path: "/product" },
    { label: "Favorites", icon: <FavoriteBorderIcon />, path: "/favorites" },
    { label: "Inbox", icon: <ChatBubbleOutlineIcon />, path: "/inbox" },
    { label: "Order Lists", icon: <ListAltIcon />, path: "/orders" },
    { label: "Product Stock", icon: <ViewListIcon />, path: "/stock" },
    { label: "Sales", icon: <CardGiftcardIcon />, path: "/sales" },
    { label: "Calendar", icon: <CalendarMonthIcon />, path: "/calendar" },
    { label: "Tasks", icon: <AssignmentIcon />, path: "/tasks" },
    { label: "Customers", icon: <GroupIcon />, path: "/customers" },
    { label: "Expenses", icon: <MoneyIcon />, path: "/expenses" },
    { label: "Extensions", icon: <ExtensionIcon />, path: "/extensions" },
    { label: "Profile", icon: <PersonOutlineIcon />, path: "/profile" },
    { label: "Reports", icon: <TableChartIcon />, path: "/reports" },
    { label: "Settings", icon: <SettingsIcon />, path: "/settings" },
    { label: "Logout", icon: <PowerSettingsNewIcon />, path: "/logout" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarWidth,
        "& .MuiDrawer-paper": {
          width: sidebarWidth,
          boxSizing: "border-box",
          p: 2,
          borderRight: "none",
        },
      }}
    >
      <Typography
        variant="h6"
        sx={{ mb: 3, color: "#4880ff", fontWeight: "bold", pl: 1 }}
      >
        QuickSell
      </Typography>

      {/* Main menu */}
      <List sx={{ mb: 2, borderBottom: "1px solid #eee", pb: 1 }}>
        {menuItems.map((item, i) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={i}
              component={Link}
              to={item.path}
              sx={{
                bgcolor: isActive ? "#4880ff" : "transparent",
                color: isActive ? "white" : "inherit",
                borderRadius: 1.5,
                mb: 1,
                "&:hover": { bgcolor: isActive ? "#4880ff" : "#f5f5f5" },
              }}
            >
              <ListItemIcon
                sx={{ color: isActive ? "white" : "inherit", minWidth: 40 }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}

export { sidebarWidth };
