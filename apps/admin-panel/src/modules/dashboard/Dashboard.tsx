import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Link,
} from "@mui/material";
import { SportsSoccer, Event, AttachMoney } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import AdminLayout from "../../components/layout/AdminLayout";
import api from "../../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ turfs: 0, bookings: 0, revenue: 0 });

  useEffect(() => {
    Promise.all([
      api.get("/turfs").then((r) => r.data),
      api.get("/bookings").then((r) => r.data),
    ])
      .then(([turfs, bookings]) => {
        const today = new Date().toISOString().slice(0, 10);
        const todayBookings = (bookings || []).filter((b: { date: string }) => b.date === today);
        const revenue = (bookings || [])
          .filter((b: { status: string }) => b.status === "CONFIRMED")
          .reduce((s: number, b: { amount?: number }) => s + (b.amount || 0), 0);
        setStats({
          turfs: Array.isArray(turfs) ? turfs.length : 0,
          bookings: todayBookings.length,
          revenue,
        });
      })
      .catch(() => setStats({ turfs: 0, bookings: 0, revenue: 0 }));
  }, []);

  const statCards = [
    {
      title: "Total Turfs",
      value: String(stats.turfs),
      icon: <SportsSoccer sx={{ fontSize: 32 }} />,
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      bgGlow: "rgba(16,185,129,0.15)",
      to: "/turfs",
    },
    {
      title: "Bookings Today",
      value: String(stats.bookings),
      icon: <Event sx={{ fontSize: 32 }} />,
      gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
      bgGlow: "rgba(99,102,241,0.15)",
      to: "/bookings",
    },
    {
      title: "Revenue",
      value: `₹${stats.revenue.toLocaleString()}`,
      icon: <AttachMoney sx={{ fontSize: 32 }} />,
      gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      bgGlow: "rgba(245,158,11,0.15)",
      to: "/bookings",
    },
  ];

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Overview
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back. Here&apos;s what&apos;s happening today.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {statCards.map((stat, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Link component={RouterLink} to={stat.to} underline="none">
              <Card
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: -20,
                    right: -20,
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: stat.bgGlow,
                    filter: "blur(40px)",
                  }}
                />
                <CardContent sx={{ position: "relative", p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={500}>
                        {stat.title}
                      </Typography>
                      <Typography
                        variant="h4"
                        sx={{
                          mt: 1,
                          fontWeight: 700,
                          fontFamily: '"JetBrains Mono", monospace',
                        }}
                      >
                        {stat.value}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        background: stat.bgGlow,
                        color: stat.gradient,
                      }}
                    >
                      {stat.icon}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </AdminLayout>
  );
}
