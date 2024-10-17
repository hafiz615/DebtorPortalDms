import { Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import CreditorsDetail from "../screens/creditorsDetail";
import UploadFile from "../components/uploadFile";

export default function CaseStepper({ setCreateCaseSteps }) {
  const [activeStep, setActiveStep] = useState(0);
  const loginType = "google";
  const steps = loginType === "clearHead" ? ["", ""] : ["", "", ""];

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    } else {
      setCreateCaseSteps(0);
    }
  };

  const handleNext = () => {
    if (loginType === "clearHead") {
      //upload mca api
      // if (activeStep === 0) {
      // }

      //add cases api
      // if (activeStep === 1) {
      // }

      if (activeStep === 0) {
        setActiveStep(activeStep + 1);
      } else {
        setCreateCaseSteps(2);
      }
    } else {
      //upload mca api
      // if (activeStep === 0) {
      // }

      //upload bank statement api
      // if (activeStep === 1) {
      // }

      //add cases api
      // if (activeStep === 2) {
      // }
      setActiveStep(activeStep + 1);
      if (activeStep === 2) {
        setCreateCaseSteps(2);
      }
    }
  };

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
          {loginType === "clearHead"
            ? activeStep === 0
              ? "Let Us Analyze Your Contracts"
              : activeStep === 1
              ? "Things We Know About You"
              : null
            : activeStep === 0
            ? "Let Us Analyze Your Contracts"
            : activeStep === 1
            ? "Let Us Analyze Your Financials"
            : activeStep === 2
            ? "Things We Know About You"
            : null}
        </Typography>
      </div>

      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          width: {
            xs: "100%",
            md: "20%",
          },
          mt: "1rem",
        }}
      >
        {steps?.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps} sx={{ fill: Colors.PURPLE }}>
              <StepLabel
                {...labelProps}
                sx={{
                  cursor: "pointer",
                  "& .MuiStepLabel-label": {
                    fontSize: { xs: fonts.SMALL, sm: fonts.LARGE },
                  },
                }}
                StepIconProps={{
                  sx: {
                    color: Colors.PURPLE,
                    "&.Mui-active": {
                      color: Colors.PURPLE,
                    },
                    "&.Mui-completed": {
                      color: Colors.PURPLE,
                    },
                  },
                }}
                onClick={() => {
                  handleStep(index)();
                }}
              >
                {label}
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {loginType === "clearHead" ? (
        activeStep === 0 ? (
          <UploadFile type="mca" />
        ) : activeStep === 1 ? (
          <CreditorsDetail />
        ) : null
      ) : activeStep === 0 ? (
        <UploadFile type="mca" />
      ) : activeStep === 1 ? (
        <UploadFile type="statements" />
      ) : activeStep === 2 ? (
        <CreditorsDetail />
      ) : null}

      <Grid
        sx={{
          display: "flex",
          width: "100%",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "center",
          alignItems: { xs: "center", md: "unset" },
          gap: "10px",
          position: "absolute",
          bottom: "12vh",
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
    </div>
  );
}
