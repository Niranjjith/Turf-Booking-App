import { Box, Drawer, Toolbar, AppBar, Typography, List, ListItemButton, ListItemIcon } from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Dashboard as DashboardIcon, SportsSoccer, Logout } from "@mui/icons-material";

const drawerWidth = 260;

const navItems = [
  { path: "/", label: "Dashboard", icon: <DashboardIcon /> },
  { path: "/turfs", label: "Turfs", icon: <SportsSoccer /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(90deg, #10b981, #6366f1