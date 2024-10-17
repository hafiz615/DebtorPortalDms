import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Colors } from "../config/default";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import CustomTextField from "../components/customField";
import TextButton from "../components/textButton";
import { useNavigate } from "react-router-dom";

const Agreement = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const commonTextStyles = {
    textAlign: "center",
    fontFamily: FONT_FAMILY,
    width: { xs: "90%", md: "40%" },
    fontSize: { xs: fonts.SMALL, md: fonts.LARGE },
    mt: "1rem",
  };

  const handleSend = () => {
    navigate("/home");
  };

  return (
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
          width: { xs: "90%", md: "50%" },
          height: { xs: "30vh", md: "40vh" },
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
          src="https://www.youtube.com/embed/tgbNymZ7vqY"
          title="Embedded Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Box>

      <Typography sx={commonTextStyles}>
        Please sign the agreement to proceed
      </Typography>

      <Box sx={{ display: "flex", gap: 1, mt: "10px" }}>
        <CustomTextField
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextButton
          buttonText="Send"
          backgroundColor={Colors.PURPLE}
          hoverColor={Colors.PURPLE}
          borderRadius="6px"
          width="4rem"
          height="2rem"
          fontColor={Colors.WHITE}
          onClick={handleSend}
        />
      </Box>
    </Box>
  );
};

export default Agreement;
