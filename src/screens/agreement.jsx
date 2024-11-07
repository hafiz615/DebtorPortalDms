import React, { useState } from "react";

import { Box, Grid, Typography, useMediaQuery } from "@mui/material";

import { Colors } from "../config/default";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import CustomTextField from "../components/customField";
import TextButton from "../components/textButton";
import { useNavigate } from "react-router-dom";
import AppLogo from "../assets/appLogo.png";
import { useSelector } from "react-redux";

const Agreement = () => {
  const userInfo = useSelector((state) => state.user.user);
  const videoUrl = useSelector((state) => state.videoUrl.videoUrl);
  const [email, setEmail] = useState(userInfo?.email || "");
  const extraSmallScreen = useMediaQuery("(max-width:600px)");
  const navigate = useNavigate();

  const commonTextStyles = {
    textAlign: "center",
    fontFamily: FONT_FAMILY,
    width: { xs: "90%", md: "50%" },
    fontSize: { xs: fonts.SMALL, md: fonts.LARGE },
    mt: "1rem",
  };

  const handleSend = () => {
    navigate("/home");
  };

  return (
    <Grid
      sx={{
        width: "100%",
        height: "100vh",
        background: Colors.GRADIENT,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflowY: "auto",
        "&::-webkit-scrollbar": {
          width: "5px",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#E5E5E5",
          borderRadius: "8px",
        },
        "&::-webkit-scrollbar-track": {
          marginTop: ".8rem",
          marginBottom: ".8rem",
          backgroundColor: Colors.WHITE,
          borderRadius: "8px",
        },
      }}
    >
      <div
        style={{
          width: extraSmallScreen ? "95%" : "85%",
          height: extraSmallScreen ? "95%" : "85%",
          backgroundColor: Colors.WHITE,
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <img src={AppLogo} alt="App Logo" />
        </div>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography sx={commonTextStyles}>
            A customized video just for you will arrive in your inbox soon,
            showcasing how you can unlock exclusive benefits tailored to you!
          </Typography>

          <Box
            sx={{
              width: { xs: "90%", md: "45%" },
              height: { xs: "30vh", md: "35vh" },
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid #ddd",
              m: "1rem 0",
            }}
          >
            <iframe
              style={{ borderRadius: "10px" }}
              width="100%"
              height="100%"
              src={videoUrl}
              title="Embedded Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </Box>

          <Typography sx={commonTextStyles}>
            Please sign the agreement to proceed
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: { xs: 0, md: 1 },
              mt: "10px",
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <CustomTextField
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextButton
              disabled={!email}
              buttonText="Send"
              backgroundColor={Colors.PURPLE}
              hoverColor={Colors.PURPLE}
              borderRadius="6px"
              width={extraSmallScreen ? "100%" : "4rem"}
              height="2rem"
              fontColor={Colors.WHITE}
              onClick={handleSend}
            />
          </Box>
        </Box>
      </div>
    </Grid>
  );
};

export default Agreement;
