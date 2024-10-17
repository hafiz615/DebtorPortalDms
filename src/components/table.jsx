import React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { Colors } from "../config/default";

export default function CustomTable({ tableHeader, rows }) {
  return (
    <TableContainer component={Paper} style={{ borderRadius: "10px" }}>
      <Table>
        <TableHead sx={{ backgroundColor: Colors.PURPLE }}>
          <TableRow>
            {tableHeader?.map((item) => (
              <TableCell sx={{ color: Colors.WHITE, fontFamily: "Nunito" }}>
                {item}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows?.map((item) => (
            <TableRow>
              {Object.entries(item)?.map(([key, value]) => (
                <TableCell>{value}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
