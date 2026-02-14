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
              <TableCell>Location</TableCell>
              <TableCell align="right">Price / Hr</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton height={24} width="60%" /></TableCell>
                  <TableCell><Skeleton height={24} width="40%" /></TableCell>
                  <TableCell align="right"><Skeleton height={24} width={80} sx={{ ml: "auto" }} /></TableCell>
                </TableRow>
              ))
            ) : turfs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center" sx={{ py: 6 }}>
                  <Typography color="text.secondary">No turfs found</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Add turfs via your API or database
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              turfs.map((t) => (
                <TableRow
                  key={t._id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "rgba(16,185,129,0.04)",
                    },
                  }}
                >
                  <TableCell>
                    <Typography fontWeight={600}>{t.name}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={t.location}
                      size="small"
                      sx={{
                        background: "rgba(99,102,241,0.15)",
                        color: "#818cf8",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      fontWeight={600}
                      sx={{
                        fontFamily: '"JetBrains Mono", monospace',
                        color: "#10b981",
                      }}
                    >
                      ₹{t.pricePerHour}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </AdminLayout>
  );
}
