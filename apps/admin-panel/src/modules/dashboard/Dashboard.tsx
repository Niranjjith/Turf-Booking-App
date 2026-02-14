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
      </Box>

      <Grid container spacing={3}>
        {statCards.map((stat, i) => (
          <Grid item xs={12} md={4} key={i}>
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
          </Grid>
        ))}
      </Grid>
    </AdminLayout>
  );
}
