import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Card,
  Typography,
  Box,
  Skeleton,
  Chip,
} from "@mui/material";
import api from "../../api/axios";
import AdminLayout from "../../components/layout/AdminLayout";

export default function Turfs() {
  const [turfs, setTurfs] = useState<{ _id: string; name: string; location: string; pricePerHour: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/turfs")
      .then((res) => setTurfs(res.data))
      .catch(() => setTurfs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Turfs
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your turf listings
        </Typography>
      </Box>

      <Card
        sx={{
          overflow: "hidden",
          "& .MuiTable-root": {
            minWidth: 500,
          },
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
      