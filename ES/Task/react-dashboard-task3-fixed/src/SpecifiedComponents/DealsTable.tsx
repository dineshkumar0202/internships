import React from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Paper,
  Typography,
} from "@mui/material";
import { Deal } from "../types";
import watch from "../assets/Bitmap.png";

const ICON_MAP: Record<string, string> = {
  user:watch,
  sales: watch,
  pending: watch,
};

interface DealsTableProps {
  deals: Deal[];

}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
      return { bg: "#D1FAE5", color: "#065F46" }; // Green
    case "pending":
      return { bg: "#FEF3C7", color: "#92400E" }; // Yellow
    case "rejected":
      return { bg: "#FEE2E2", color: "#B91C1C" }; // Red
    default:
      return { bg: "#E5E7EB", color: "#374151" };
  }
};

const DealsTable: React.FC<DealsTableProps> = ({ deals }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: "20px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        bgcolor: "#FFFFFF",
      }}
    >
      <Typography variant="h6" fontWeight={600} mb={2}>
        Deals Details
      </Typography>

      <TableContainer>
        <Table>
          {/* Table Head */}
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Customer</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date · Time</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Piece</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {deals.map((deal) => {
              const { bg, color } = getStatusColor(deal.status);

              return (
                <TableRow
                  key={deal.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  {/* Product with Image */}
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar src={deal.image} alt={deal.productName} />
                      <Typography fontWeight={500}>{deal.productName}</Typography>
                    </Box>
                  </TableCell>

                  <TableCell>{deal.customerName}</TableCell>
                  <TableCell>{deal.location}</TableCell>
                  <TableCell>{deal.dateTime}</TableCell>
                  <TableCell>{deal.piece}</TableCell>

                  {/* Amount */}
                  <TableCell>${deal.amount.toLocaleString()}</TableCell>

                  {/* Status Pill */}
                  <TableCell>
                    <Chip
                      label={deal.status}
                      sx={{
                        bgcolor: bg,
                        color: color,
                        fontWeight: 600,
                        px: 1.5,
                        borderRadius: "8px",
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default DealsTable;
