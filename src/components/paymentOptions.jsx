import React, { useState } from "react";
import { RadioGroup, FormControlLabel, Radio, Grid } from "@mui/material";
import { Colors } from "../config/default";

const PaymentOptions = ({ selectedValue, setSelectedValue }) => {
  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  return (
    <RadioGroup value={selectedValue} onChange={handleChange}>
      <Grid container direction="column" spacing={2}>
        <Grid item container alignItems="center" justifyContent="space-between">
          <FormControlLabel
            value="lumpSum"
            control={
              <Radio
                sx={{
                  color: Colors.PURPLE,
                  "&.Mui-checked": { color: Colors.PURPLE },
                }}
              />
            }
            label="Lump Sum"
            sx={{ color: "#000", fontWeight: "500" }}
          />
          <span>$1,300.00</span>
        </Grid>

        <Grid item container alignItems="center" justifyContent="space-between">
          <FormControlLabel
            value="4weeks"
            control={
              <Radio
                sx={{
                  color: Colors.PURPLE,
                  "&.Mui-checked": { color: Colors.PURPLE },
                }}
              />
            }
            label="4 Weeks"
            sx={{ color: "#000", fontWeight: "500" }}
          />
          <span>$1,800.00</span>
        </Grid>

        <Grid item container alignItems="center" justifyContent="space-between">
          <FormControlLabel
            value="12months"
            control={
              <Radio
                sx={{
                  color: Colors.PURPLE,
                  "&.Mui-checked": { color: Colors.PURPLE },
                }}
              />
            }
            label="12 Months"
            sx={{ color: "#000", fontWeight: "500" }}
          />
          <span>$2,300.00</span>
        </Grid>
      </Grid>
    </RadioGroup>
  );
};

export default PaymentOptions;
