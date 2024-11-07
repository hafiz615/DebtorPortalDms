import React from "react";
import { Grid, Paper, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
} from "recharts";
import { Colors } from "../config/default";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const prepareSalesData = (salesData) => {
  return salesData?.map((entry) => {
    const [monthYear, sales] = Object.entries(entry)[0];
    return {
      month: monthYear,
      sales: sales,
    };
  });
};

export default function Graphs({ salesData, title }) {
  const formattedSalesData = prepareSalesData(salesData);

  return (
    <Grid item xs={12}>
      <Paper sx={{ padding: { xs: "10px", sm: "20px" } }}>
        <Typography
          sx={{
            textAlign: "left",
            fontSize: fonts.MEDIUM,
            mb: "1rem",
            color: Colors.PURPLE,
            fontWeight: "700",
            fontFamily: FONT_FAMILY,
          }}
        >
          {title}
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formattedSalesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="sales"
              stroke={Colors.PURPLE}
              fill={Colors.PURPLE}
              fillOpacity={1}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke={Colors.PURPLE}
              strokeWidth={2}
              dot={{ fill: Colors.PURPLE, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Paper>
    </Grid>
  );
}
