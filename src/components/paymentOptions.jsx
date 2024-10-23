import React from "react";
import { RadioGroup, FormControlLabel, Radio, Grid } from "@mui/material";
import { Colors } from "../config/default";

const PaymentOptions = ({ commissions, selectedValue, setSelectedValue }) => {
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
          <span>${commissions?.lumpSum}</span>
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
          <span>${commissions?.["4Week"]}</span>
        </Grid>

        <Grid item container alignItems="center" justifyContent="space-between">
          <FormControlLabel
            value="12 Weeks"
            control={
              <Radio
                sx={{
                  color: Colors.PURPLE,
                  "&.Mui-checked": { color: Colors.PURPLE },
                }}
              />
            }
            label="12 Weeks"
            sx={{ color: "#000", fontWeight: "500" }}
          />
          <span>${commissions?.["4month"]}</span>
        </Grid>
      </Grid>
    </RadioGroup>
  );
};

export default PaymentOptions;
