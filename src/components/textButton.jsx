import React from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

import { Colors } from "../config/default";
import { fonts } from "../constants/appConstatnts";

function TextButton({
  fontColor,
  buttonText,
  onClick,
  disabled,
  loading,
  marginTop,
  height,
  startIcon,
  marginBottom,
  marginRight,
  paddingLeft,
  paddingRight,
  backgroundColor,
  hoverColor,
  width,
  loginFont,
  boxShadow,
  borderRadius,
  padding,
}) {
  return (
    <Button
      variant="contained"
      startIcon={startIcon}
      sx={{
        width: width,
        fontFamily: "Nunito",
        fontWeight: loginFont || "500",
        height: { height },
        boxShadow: boxShadow,
        marginTop: { marginTop },
        marginBottom: {
          marginBottom,
        },
        marginRight: { marginRight },
        paddingLeft: { paddingLeft },
        paddingRight: { paddingRight },
        padding: padding,
        fontSize: { xs: fonts.SMALL, sm: fonts.LARGE },
        borderRadius: borderRadius || "10px",
        color: fontColor ? fontColor : Colors.WHITE,
        backgroundColor: backgroundColor,
        textTransform: "none",
        "&:hover": {
          background: hoverColor || Colors.PURPLE,
          boxShadow: boxShadow,
          border: "none",
        },
      }}
      onClick={onClick}
      disabled={disabled}
    >
      {loading ? (
        <CircularProgress size={24} sx={{ color: Colors.WHITE }} />
      ) : (
        buttonText
      )}
    </Button>
  );
}

export default TextButton;
