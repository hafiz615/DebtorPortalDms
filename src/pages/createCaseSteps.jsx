import React, { useState } from "react";
import { Colors } from "../config/default";
import AppLogo from "../assets/image 7 (1).png";
import TextButton from "../components/textButton";
import Introduction from "./introduction";
import { useNavigate } from "react-router-dom";
import CaseStepper from "./stepper";
import Summary from "./summary";
import SelectPlan from "../screens/selectPlan";
import Agreement from "../screens/agreement";

export default function CreateCaseSteps() {
  const [createCaseSteps, setCreateCaseSteps] = useState(0);
  const navigate = useNavigate();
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
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: Colors.GRADIENT,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "85%",
          height: "85%",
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
        {createCaseSteps === 2 && (
          <Summary setCreateCaseSteps={setCreateCaseSteps} />
        )}
        {createCaseSteps === 3 && (
          <SelectPlan setCreateCaseSteps={setCreateCaseSteps} />
        )}
        {createCaseSteps === 4 && <Agreement />}

        {createCaseSteps === 0 && (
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
        )}
      </div>
    </div>
  );
}
