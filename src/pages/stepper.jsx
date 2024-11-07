import { Grid, Typography, useMediaQuery } from "@mui/material";
import React, { useState } from "react";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { Colors } from "../config/default";
import TextButton from "../components/textButton";
import CreditorsDetail from "../screens/creditorsDetail";
import UploadFile from "../components/uploadFile";
import { UploadFiles, UploadMcaAndStatements } from "../services/services";
import { useToast } from "../toaster/toastContext";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCreditorIds } from "../redux/slice/creditorDataSlice";

export default function CaseStepper({ setCreateCaseSteps }) {
  const [activeStep, setActiveStep] = useState(0);
  const [mcaFiles, setMcaFiles] = useState([]);
  const [mcaSignedUrl, setMcaSignedUrl] = useState([]);
  const [statementFiles, setStatementFiles] = useState([]);
  const [creditors, setCreditors] = useState([]);
  const [debtorId, setDebtorId] = useState();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const extraSmallScreen = useMediaQuery("(max-width:600px)");

  const loginType = "google";
  const steps = loginType === "clearHead" ? ["", ""] : ["", "", ""];

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    } else {
      setCreateCaseSteps(0);
    }
  };

  const handleNext = async () => {
    if (loginType === "clearHead") {
      if (activeStep === 0) {
        const resMca = await UploadFiles(mcaFiles);
        if (resMca?.status === 200) {
          const payload = {
            mca: resMca?.data?.data,
          };
          const res = await UploadMcaAndStatements(payload);
          if (res?.status === 200) {
            setActiveStep(activeStep + 1);
            setCreditors(res?.data?.data?.creditors);
            setDebtorId(res?.data?.data?.debtorId);
            setLoading(false);
            showToast(res?.data?.message, "success");
          } else {
            setLoading(false);
            showToast(res?.response?.data?.message, "error");
          }
        }
      }
      if (activeStep === 1) {
        navigate(`/summary/${debtorId}`);
        const creditorIds = creditors && creditors?.map((item) => item?.caseId);
        dispatch(setCreditorIds(creditorIds));
      }

      if (activeStep === 0) {
        setActiveStep(activeStep + 1);
      } else {
        setCreateCaseSteps(2);
      }
    } else {
      if (activeStep === 0) {
        setActiveStep(activeStep + 1);
        const resMca = await UploadFiles(mcaFiles);
        if (resMca?.status === 200) {
          setMcaSignedUrl(resMca?.data?.data);
        }
      }
      if (activeStep === 1) {
        setLoading(true);
        const resStatement = await UploadFiles(statementFiles);
        if (resStatement?.status === 200) {
          const payload = {
            mca: mcaSignedUrl || [],
            bankStatements: resStatement?.data?.data || [],
          };
          const res = await UploadMcaAndStatements(payload);
          if (res?.status === 200) {
            setCreditors(res?.data?.data?.creditors);
            setDebtorId(res?.data?.data?.debtorId);
            setLoading(false);
            setActiveStep(activeStep + 1);
            showToast(res?.data?.message, "success");
          } else {
            setLoading(false);
            showToast(res?.response?.data?.message, "error");
          }
        }
      }
      if (activeStep === 2) {
        navigate(`/summary/${debtorId}`);
        const creditorIds = creditors && creditors?.map((item) => item?.caseId);
        dispatch(setCreditorIds(creditorIds));
      }
    }
  };

  const disabledStepper =
    loginType === "clearHead"
      ? activeStep === 0
        ? mcaFiles?.length === 0
        : false
      : activeStep === 0
      ? mcaFiles?.length === 0
      : activeStep === 1
      ? statementFiles?.length === 0
      : false;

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
                // onClick={() => {
                //   handleStep(index)();
                // }}
              >
                {label}
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {loginType === "clearHead" ? (
        activeStep === 0 ? (
          <UploadFile type="mca" files={mcaFiles} setFiles={setMcaFiles} />
        ) : activeStep === 1 ? (
          <CreditorsDetail creditors={creditors} setCreditors={setCreditors} />
        ) : null
      ) : activeStep === 0 ? (
        <UploadFile type="mca" files={mcaFiles} setFiles={setMcaFiles} />
      ) : activeStep === 1 ? (
        <UploadFile
          type="statements"
          files={statementFiles}
          setFiles={setStatementFiles}
        />
      ) : activeStep === 2 ? (
        <CreditorsDetail creditors={creditors} setCreditors={setCreditors} />
      ) : null}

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
        {activeStep !== 2 && (
          <TextButton
            disabled={loading}
            buttonText="Back"
            width="8rem"
            backgroundColor={Colors.DIM_GRAY}
            hoverColor={Colors.DIM_GRAY}
            fontColor={Colors.DARK_GRAY}
            onClick={handleBack}
            marginTop="1rem"
            height="2rem"
          />
        )}

        <TextButton
          disabled={disabledStepper || loading}
          buttonText={
            activeStep === 2 ? "Analyze and get Settlement Ranges" : "Next"
          }
          width={activeStep === 2 ? "20rem" : "8rem"}
          backgroundColor={Colors.PURPLE}
          hoverColor={Colors.PURPLE}
          onClick={handleNext}
          loading={loading}
          marginTop="1rem"
          height="2rem"
        />
      </Grid>
    </div>
  );
}
