import * as React from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Colors } from "../config/default";
import googleLogo from "../assets/Google.png";
import facebookLogo from "../assets/facebook.png";
import clearheadLogo from "../assets/Icon _ White.png";
import { Typography } from "@mui/material";
import { FONT_FAMILY, fonts } from "../constants/appConstatnts";
import { useNavigate } from "react-router-dom";
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import { SignIn } from "../services/services";
import { useToast } from "../toaster/toastContext";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slice/userSlice";

const textStyling = { fontFamily: FONT_FAMILY, fontWeight: "700" };

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    backgroundColor: Colors.LIGHT_BLUE,
    padding: "10px",
    textAlign: "center",
    minWidth: 180,
    color: "rgb(55, 65, 81)",
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
    },
    ...theme.applyStyles("dark", {
      color: theme.palette.grey[300],
    }),
  },
}));

export default function LoginSignup() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const googleProvider = new GoogleAuthProvider();
  const facebookProvider = new FacebookAuthProvider();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleMenuClick = () => {
  //   setAnchorEl(null);
  //   navigate("/clearHeadLogin");
  // };

  const handleLogin = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      if (res) {
        const payload = {
          name: res?.user?.displayName,
          email: res?.user?.email,
          phone: res?.user?.phoneNumber || "",
          platform: "Google",
        };
        const response = await SignIn(payload);
        if (response?.status === 201) {
          dispatch(setUser(response?.data?.data?.user));
          localStorage.setItem("token", response?.data?.data?.token);
          navigate("/createCase");
          showToast("Logged In Successfully", "success");
        } else {
          const errorMessage = response?.response?.data?.message;
          showToast(errorMessage, "error");
        }
      }
    } catch (error) {}
  };

  const handleFacebookLogin = async () => {
    try {
      const result = await signInWithPopup(auth, facebookProvider);
      if (result) {
        const payload = {
          name: result?.user?.displayName,
          email: result?.user?.email,
          phone: result?.user?.phoneNumber || "",
          platform: "Facebook",
        };
        const response = await SignIn(payload);
        if (response?.status === 201) {
          dispatch(setUser(response?.data?.data?.user));
          localStorage.setItem("token", response?.data?.data?.token);
          navigate("/createCase");
          showToast("Logged In Successfully", "success");
        } else {
          const errorMessage = response?.response?.data?.message;
          showToast(errorMessage, "error");
        }
      }
    } catch (error) {}
  };

  return (
    <div
      style={{
        backgroundImage: `url(${require("../assets/websiteBackground.png")})`,
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "flex-end",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Button
        variant="contained"
        disableElevation
        onClick={handleClick}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{
          backgroundColor: Colors.PURPLE,
          borderRadius: "10px",
          height: "2.5rem",
          padding: "1rem",
          fontSize: fonts.LARGE,
          textTransform: "none",
          fontFamily: FONT_FAMILY,
          mr: "1rem",
          mt: "1rem",
        }}
      >
        Sign In | Sign Up
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <div style={{ width: "100%" }}>
          <Typography sx={textStyling}>Continue with</Typography>
          <MenuItem
            sx={{
              backgroundColor: Colors.WHITE,
              mt: "10px",
              p: "10px",
              borderRadius: "10px",
            }}
            onClick={handleLogin}
            disableRipple
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: "40px" }}>
                <img src={googleLogo} alt="google" />
              </div>
              <Typography sx={textStyling}>Sign in with google</Typography>
            </div>
          </MenuItem>
          <MenuItem
            sx={{
              backgroundColor: Colors.WHITE,
              mt: "10px",
              p: "10px",
              borderRadius: "10px",
            }}
            onClick={handleFacebookLogin}
            disableRipple
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: "40px" }}>
                <img src={facebookLogo} alt="Facebook" />
              </div>
              <Typography sx={textStyling}>Sign in with Facebook</Typography>
            </div>
          </MenuItem>
          <MenuItem
            sx={{
              backgroundColor: Colors.WHITE,
              mt: "10px",
              p: "10px",
              borderRadius: "10px",
            }}
            // onClick={handleMenuClick}
            disableRipple
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: "40px" }}>
                <img
                  src={clearheadLogo}
                  alt="ClearHead"
                  height={20}
                  width={20}
                />
              </div>
              <Typography sx={textStyling}>Sign in with Clearhead</Typography>
            </div>
          </MenuItem>
        </div>
      </StyledMenu>
    </div>
  );
}
