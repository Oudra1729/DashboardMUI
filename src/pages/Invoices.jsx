// src/components/InvoicesTable.jsx
import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

export default function InvoicesTable() {
  const invoices = [
    { id: 1, client: "Brahim", amount: "1200 MAD", status: "Paid" },
    { id: 2, client: "Omar", amount: "800 MAD", status: "Pending" },
    { id: 3, client: "Sara", amount: "1500 MAD", status: "Unpaid" },
  ];

  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Client</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.client}</TableCell>
              <TableCell>{row.amount}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>
                <Button size="small">View</Button>
                <Button size="small" color="success">
                  Pay
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
