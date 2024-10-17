import { Typography } from "@mui/material";
import React, { useState } from "react";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import { useNavigate } from "react-router-dom";
import UploadMca from "../components/uploadMca";
import CreditorsDetail from "../screens/creditorsDetail";

export default function CaseStepper({ setCreateCaseSteps }) {
  const [activeStep, setActiveStep] = useState(0);
  const steps = ["", ""];
  // const navigate = useNavigate();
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
    if (activeStep === 0) {
      setActiveStep(activeStep + 1);
    } else {
      setCreateCaseSteps(2);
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
          Let Us Analyze Your Contracts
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
      {activeStep === 0 && <UploadMca />}
      {activeStep === 1 && <CreditorsDetail />}

      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "center",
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
      </div>
    </div>
  );
}
