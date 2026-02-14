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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import api from "../../api/axios";
import AdminLayout from "../../components/layout/AdminLayout";

type TurfInfo = { _id: string; name: string; location: string; pricePerHour: number };
type Booking = {
  _id: string;
  turfId: TurfInfo;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  paymentMethod?: string;
  amount?: number;
  createdAt: string;
};

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailBooking, setDetailBooking] = useState<Booking | null>(null);

  useEffect(() => {
    api
      .get("/bookings")
      .then((res) => setBookings(res.data || []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (s: string) =>
    s === "CONFIRMED" ? "success" : s === "LOCKED" ? "warning" : "default";

  const paymentLabel = (p?: string) => p || "—";

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Bookings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          All turf bookings
        </Typography>
      </Box>

      <Card
        sx={{
          overflow: "auto",
          "& .MuiTable-root": { minWidth: 700 },
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Turf</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Time</TableCell>
              <TableCell>Payment</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton height={24} width="80%" /></TableCell>
                  <TableCell><Skeleton height={24} width="60%" /></TableCell>
                  <TableCell><Skeleton height={24} width={100} /></TableCell>
                  <TableCell><Skeleton height={24} width={90} /></TableCell>
                  <TableCell><Skeleton height={24} width={80} /></TableCell>
                  <TableCell><Skeleton height={24} width={60} /></TableCell>
                  <TableCell><Skeleton height={24} width={70} /></TableCell>
                  <TableCell><Skeleton height={24} width={80} /></TableCell>
                </TableRow>
              ))
            ) : bookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <Typography color="text.secondary">No bookings yet</Typography>
                </TableCell>
              </TableRow>
            ) : (
              bookings.map((b) => (
                <TableRow
                  key={b._id}
                  sx={{ "&:hover": { bgcolor: "rgba(16,185,129,0.04)" }, cursor: "pointer" }}
                  onClick={() => setDetailBooking(b)}
                >
                  <TableCell>
                    <Typography fontWeight={600}>
                      {typeof b.turfId === "object" ? (b.turfId as TurfInfo).name : "—"}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {typeof b.turfId === "object" ? (b.turfId as TurfInfo).location : ""}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography>{b.userName || b.userEmail || "Guest"}</Typography>
                    {b.userEmail && (
                      <Typography variant="caption" color="text.secondary" display="block">
                        {b.userEmail}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>{b.userPhone || "—"}</TableCell>
                  <TableCell>{b.date}</TableCell>
                  <TableCell>
                    {b.startTime} – {b.endTime}
                  </TableCell>
                  <TableCell>{paymentLabel(b.paymentMethod)}</TableCell>
                  <TableCell>
                    <Typography fontWeight={600} sx={{ fontFamily: '"JetBrains Mono"' }}>
                      {b.amount != null ? `₹${b.amount}` : "—"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={b.status} color={statusColor(b.status)} size="small" />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={!!detailBooking} onClose={() => setDetailBooking(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Booking Details</DialogTitle>
        <DialogContent>
          {detailBooking && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
              <DetailRow label="Turf" value={typeof detailBooking.turfId === "object" ? (detailBooking.turfId as TurfInfo).name : "—"} />
              <DetailRow label="Location" value={typeof detailBooking.turfId === "object" ? (detailBooking.turfId as TurfInfo).location : ""} />
              <DetailRow label="Date" value={detailBooking.date} />
              <DetailRow label="Time" value={`${detailBooking.startTime} – ${detailBooking.endTime}`} />
              <DetailRow label="Status" value={detailBooking.status} />
              <DetailRow label="Payment" value={detailBooking.paymentMethod || "—"} />
              <DetailRow label="Amount" value={detailBooking.amount != null ? `₹${detailBooking.amount}` : "—"} />
              <DetailRow label="Person Name" value={detailBooking.userName || "—"} />
              <DetailRow label="Email" value={detailBooking.userEmail || "—"} />
              <DetailRow label="Phone" value={detailBooking.userPhone || "—"} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailBooking(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Typography color="text.secondary" sx={{ minWidth: 120 }}>{label}</Typography>
      <Typography fontWeight={500}>{value}</Typography>
    </Box>
  );
}
