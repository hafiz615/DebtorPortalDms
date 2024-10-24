import { Typography, Box, Avatar, Grid } from "@mui/material";
import React from "react";
import { Colors } from "../config/default";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";

export default function Introduction() {
  const steps = [
    "Restructured settlement plan",
    "Reduce weekly payments up to 80%",
    "Get it settled within a workable budget",
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div>
        <Typography
          sx={{ textAlign: "center", fontFamily: FONT_FAMILY, mt: "10px" }}
        >
          How it works
        </Typography>
      </div>
      <Grid
        sx={{
          display: "flex",
          width: "80%",
          border: `1px solid ${Colors.LIGHT_GRAY}`,
          padding: "1rem",
          borderRadius: "5px",
          height: "50vh",
          marginTop: "1rem",
          alignItems: "center",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Grid
          sx={{
            width: { xs: "100%", md: "50%" },
            height: "40vh",
          }}
        >
          <iframe
            style={{ borderRadius: "10px" }}
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/RGOj5yH7evk"
            title="Embedded Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </Grid>
        <Grid
          sx={{
            width: { xs: "100%", md: "50%" },
            display: "flex",
            paddingLeft: "5%",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Typography
            sx={{
              fontFamily: FONT_FAMILY,
              mt: { xs: "10px", sm: "0px" },
              mb: "1rem",
              fontWeight: "700",
            }}
          >
            What you get out of these 3 steps
          </Typography>
          {steps?.map((item, index) => (
            <Box key={index} display="flex" alignItems="center" mb={2}>
              <Avatar
                style={{
                  backgroundColor: Colors.PURPLE,
                  fontSize: { xs: fonts.SMALL, sm: fonts.MEDIUM },
                  marginRight: "16px",
                  fontFamily: FONT_FAMILY,
                }}
              >
                {index + 1}
              </Avatar>
              <Typography
                sx={{
                  fontFamily: FONT_FAMILY,
                  fontSize: { xs: fonts.SMALL, sm: fonts.LARGE },
                }}
              >
                {item}
              </Typography>
            </Box>
          ))}
        </Grid>
      </Grid>
    </div>
  );
}
