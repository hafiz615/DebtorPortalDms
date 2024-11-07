import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { Colors } from "../config/default";
import { FONT_FAMILY } from "../constants/appConstatnts";
import { useNavigate } from "react-router-dom";
import TextButton from "./textButton";

const typographyStyling = {
  fontFamily: "Nunito",
  color: Colors.PURPLE,
  fontSize: "1.5rem",
  fontWeight: "700",
  marginTop: "1rem",
};

const textStyling = {
  fontFamily: "Nunito",
  fontSize: "1rem",
  marginTop: "1rem",
};

export const PlanCard = ({ disabled, planTitle, label, value }) => {
  const navigate = useNavigate();
  const handleConfirm = () => {
    navigate("/agreement");
  };

  return (
    <Grid item>
      <Card
        sx={{
          borderRadius: "10px",
        }}
      >
        <CardContent sx={{ padding: 0 }}>
          <Typography
            sx={{
              backgroundColor: Colors.LIGHT_GRAY,
              padding: "16px",
              fontWeight: "700",
              fontFamily: FONT_FAMILY,
            }}
          >
            {planTitle}
          </Typography>
          <Typography sx={{ ...textStyling, fontWeight: "700" }}>
            {label}
          </Typography>
          <Typography sx={typographyStyling}>{value}</Typography>

          <TextButton
            buttonText="Select Plan"
            backgroundColor={Colors.PURPLE}
            hoverColor={Colors.PURPLE}
            borderRadius="10px"
            marginTop="1rem"
            width="90%"
            height="2.5rem"
            padding="1.5rem 0rem"
            onClick={handleConfirm}
            disabled={disabled}
          />
        </CardContent>
      </Card>
    </Grid>
  );
};
