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

export default function Graphs({ salesData, title }) {
  return (
    <Grid item xs={12}>
      <Paper style={{ padding: 20 }}>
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
          <LineChart data={salesData}>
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
              fillOpacity={0.1}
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
