import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { Typography, TextField, Grid, FormHelperText } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import Input from "@mui/material/Input";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import useMediaQuery from "@mui/material/useMediaQuery";
import TextButton from "../components/textButton";

import { Colors } from "../config/default";
import { FONT_FAMILY, fonts, LoginPage } from "../constants/appConstatnts";
import { isEmailValid } from "../config/common";

function ClearHeadLogin() {
  //   const { showToast } = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const smallScreen = useMediaQuery("(min-width:250px) and (max-width:900px)");

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  useEffect(() => {
    const auth = localStorage.getItem("token");
    if (auth) {
      navigate("/home");
    }
  }, []);
  const navigate = useNavigate();

  const handleLoginForm = async () => {
    //   setLoading(true);
    //   const params = { email: email, password: password };
    //   const login = await SignIn(params);

    //   if (login?.status === 200) {
    //     dispatch(sign_In(login?.data?.data));
    //     const token = login?.data?.data?.token;
    //     localStorage.setItem("token", token);

    //     const role = login?.data?.data?.user?.role;
    //     const GetRoleName = await GetRoleByName(role);

    //     if (GetRoleName?.status === 200) {
    //       dispatch(permissions(GetRoleName?.data?.data));
    //       navigate("/home");
    //     } else {
    //       const errorMessage = GetRoleName?.response?.data?.message;
    //       showToast(errorMessage || GetRoleName?.message, "error");
    //     }
    //   } else {
    //     const errorMessage = login?.response?.data?.message;
    //     showToast(errorMessage || login?.message, "error");
    //   }
    //   setLoading(false);
    navigate("/createCase");
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);

    if (!e.target.value.trim()) {
      setEmailError("Email is required");
    } else if (!isEmailValid(e.target.value)) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (e.target.value.length < 8) {
      setPasswordError(
        "Password must be at least 8 characters long and include special characters"
      );
    } else if (
      /(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(
        e.target.value
      )
    ) {
      setPasswordError("");
    } else {
      setPasswordError(
        "Password must contain at least one special character, one lowercase letter, and one uppercase letter"
      );
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !isButtonDisabled) {
      handleLoginForm();
    }
  };

  const isButtonDisabled =
    !email.trim() ||
    !isEmailValid(email) ||
    password.length < 8 ||
    !/(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(
      password
    );

  const {
    LOGIN_HEADING,
    FORGOT_PASSWORD,
    INPUT_PASSWORD_LABEL,
    INPUT_EMAIL_LABEL,
  } = LoginPage;

  return (
    <Grid
      container
      item
      xs={12}
      sx={{
        width: "100%",
        height: "100vh",
        backgroundColor: Colors.SKY_BLUE,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "22vw",
          display: "flex",
          flexDirection: "column",
          backgroundColor: Colors.WHITE,
          padding: "1rem 1.5rem",
          borderRadius: "10px",
        }}
      >
        <Typography
          sx={{
            fontFamily: FONT_FAMILY,
            textAlign: "center",
            fontSize: fonts.XLARGE,
            m: "1rem 0rem",
          }}
        >
          Login To Continue
        </Typography>
        <TextField
          id="standard-basic"
          label={INPUT_EMAIL_LABEL}
          variant="standard"
          sx={{
            marginBottom: "1rem",
            "& .MuiInputBase-input": {
              fontSize: smallScreen ? fonts.MEDIUM : fonts.LARGE,
              fontFamily: "Nunito",
            },
          }}
          value={email}
          onChange={handleEmailChange}
        />
        {emailError && <FormHelperText error>{emailError}</FormHelperText>}

        <FormControl variant="standard">
          <InputLabel htmlFor="standard-adornment-password">
            {INPUT_PASSWORD_LABEL}
          </InputLabel>
          <Input
            className="no-autofill-bg"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={handlePasswordChange}
            onKeyDown={handleKeyPress}
            style={{
              fontSize: smallScreen ? fonts.MEDIUM : fonts.LARGE,
              fontFamily: "Nunito",
            }}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
          {passwordError && (
            <FormHelperText error>{passwordError}</FormHelperText>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Typography
              sx={{
                fontWeight: "200",
                fontSize: smallScreen ? fonts.MEDIUM : fonts.LARGE,
                marginTop: "0.8rem",
                marginBottom: smallScreen ? "0px" : "1.5rem",
                cursor: "pointer",
                fontFamily: "Nunito",
                color: Colors.SKY_BLUE,
              }}
            >
              {FORGOT_PASSWORD}
            </Typography>
          </div>
        </FormControl>

        <TextButton
          buttonText={LOGIN_HEADING}
          disabled={isButtonDisabled}
          onClick={handleLoginForm}
          backgroundColor={Colors.SKY_BLUE}
          hoverColor={Colors.SKY_BLUE}
          borderRadius="20px"
          loading={loading}
          marginTop="1rem"
          height="2.5rem"
          loginFont="600"
        />
      </div>
    </Grid>
  );
}

export default ClearHeadLogin;
