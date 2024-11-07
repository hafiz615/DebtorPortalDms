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
            {tableHeader?.map((item, index) => (
              <TableCell
                key={index}
                sx={{ color: Colors.WHITE, fontFamily: "Nunito" }}
              >
                {item}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        {rows?.length > 0 ? (
          <TableBody>
            {rows?.map((item, rowIndex) => (
              <TableRow key={rowIndex}>
                {Object.entries(item)?.map(([key, value], cellIndex) => (
                  <TableCell sx={{ height: "2rem" }} key={cellIndex}>
                    {value}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <TableBody>
            <TableRow>
              <TableCell
                colSpan={tableHeader?.length || 1}
                sx={{
                  textAlign: "center",
                  fontFamily: "Nunito",
                }}
              >
                No Data
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </TableContainer>
  );
}
