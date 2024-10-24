import React, { useState } from "react";
import { Colors } from "../config/default";
import AppLogo from "../assets/appLogo.png";
import TextButton from "../components/textButton";
import Introduction from "./introduction";
import { useNavigate } from "react-router-dom";
import CaseStepper from "./stepper";
import { Grid, useMediaQuery } from "@mui/material";

export default function CreateCaseSteps() {
  const [createCaseSteps, setCreateCaseSteps] = useState(0);
  const navigate = useNavigate();
  const extraSmallScreen = useMediaQuery("(max-width:600px)");

  const handleBack = () => {
    if (createCaseSteps > 0) {
      setCreateCaseSteps(createCaseSteps - 1);
    } else {
      navigate("/");
    }
  };
  const handleNext = () => {
    setCreateCaseSteps(createCaseSteps + 1);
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

        {createCaseSteps === 0 && <Introduction />}
        {createCaseSteps === 1 && (
          <CaseStepper setCreateCaseSteps={setCreateCaseSteps} />
        )}

        {createCaseSteps === 0 && (
          <Grid
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "center",
              gap: "10px",
              position: "absolute",
              bottom: extraSmallScreen ? "5vh" : "12vh",
              left: 0,
              right: 0,
            }}
          >
            <TextButton
              buttonText="Back"
              width="8rem"
              backgroundColor={Colors.DIM_GRAY}
              hoverColor={Colors.DIM_GRAY}
              fontColor={Colors.DARK_GRAY}
              onClick={handleBack}
              disabled={createCaseSteps === 0}
              marginTop="1rem"
              height="2rem"
            />
            <TextButton
              buttonText="Next"
              width="8rem"
              backgroundColor={Colors.PURPLE}
              hoverColor={Colors.PURPLE}
              onClick={handleNext}
              marginTop="1rem"
              height="2rem"
            />
          </Grid>
        )}
      </div>
    </Grid>
  );
}
