import React, { useState } from "react";
import { Grid, Card, CardContent, Typography, IconButton } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import TextButton from "./textButton";
import { Colors } from "../config/default";
import { FONT_FAMILY } from "../constants/appConstatnts";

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

const divStyling = {
  display: "flex",
  justifyContent: "space-between",
  padding: "0px 10px",
};

export const PlanCard = ({
  benefits,
  disabled,
  planTitle,
  label,
  value,
  expandKey,
  onSelect,
}) => {
  const [expand, setExpand] = useState({
    plan1: false,
    plan2: false,
    plan3: false,
  });

  return (
    <Grid item xs={12} md={4}>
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
            buttonText="CHOOSE PLAN"
            backgroundColor={Colors.PURPLE}
            hoverColor={Colors.PURPLE}
            borderRadius="10px"
            marginTop="1rem"
            width="95%"
            height="2.5rem"
            padding="1.5rem 0rem"
            onClick={onSelect}
            disabled={disabled}
          />
          <IconButton
            onClick={() =>
              setExpand((prevState) => ({
                ...prevState,
                [expandKey]: !prevState?.[expandKey],
              }))
            }
            sx={{ mt: "10px" }}
          >
            {expand?.[expandKey] ? (
              <ExpandLess sx={{ color: Colors.PURPLE }} />
            ) : (
              <ExpandMore sx={{ color: Colors.PURPLE }} />
            )}
          </IconButton>
          {expand?.[expandKey] && (
            <>
              <Typography sx={{ ...textStyling, fontWeight: "700" }}>
                Benefits
              </Typography>
              <div style={divStyling}>
                <Typography sx={textStyling}>Cash Flow</Typography>
                <Typography sx={textStyling}>
                  {benefits?.cashFlow || "-"}
                </Typography>
              </div>
              <div style={divStyling}>
                <Typography sx={textStyling}>Estimated Profit</Typography>
                <Typography sx={textStyling}>
                  {benefits?.estimatedProfit || "-"}
                </Typography>
              </div>
              <div style={divStyling}>
                <Typography sx={textStyling}>Savings</Typography>
                <Typography sx={textStyling}>
                  {benefits?.savings || "-"}
                </Typography>
              </div>
              <div style={divStyling}>
                <Typography sx={textStyling}>Weeks To Be Free</Typography>
                <Typography sx={textStyling}>
                  {benefits?.weeksToBeFree || "-"}
                </Typography>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
};
