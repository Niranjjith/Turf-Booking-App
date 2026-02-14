import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { SportsSoccer, Event, AttachMoney } from "@mui/icons-material";
import AdminLayout from "../../components/layout/AdminLayout";

const statCards = [
  {
    title: "Total Turfs",
    value: "5",
    icon: <SportsSoccer sx={{ fontSize: 32 }} />,
    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    bgGlow: "rgba(16,185,129,0.15)",
  },
  {
    title: "Bookings Today",
    value: "12",
    icon: <Event sx={{ fontSize: 32 }} />,
    gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    bgGlow: "rgba(99,102,241,0.15)",
  },
  {
    title: "Revenue",
    value: "₹18,500",
    icon: <AttachMoney sx={{ fontSize: 32 }} />,
    gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    bgGlow: "rgba(245,158,11,0.15)",
  },
];

export default function Dashboard() {
  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Overview
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back. Here&apos;s what&apos;s happening today.
        </Typography>
      </B