import * as React from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import { Box, Tooltip } from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import { Colors } from "../config/default";
import LogoutIcon from "@mui/icons-material/Logout";

export default function NavBar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: Colors.PURPLE,
          height: "4rem",
          zIndex: 1,
        }}
      >
        <Toolbar>
          <Box sx={{ flexGrow: 1 }} />
          <div
            style={{
              display: "flex",

              alignItems: "center",
            }}
          >
            <Tooltip title="logout" placement="top-end">
              <IconButton
                onClick={handleLogout}
                size="large"
                edge="end"
                aria-label="account of current user"
                aria-haspopup="true"
                sx={{
                  color: Colors.WHITE,
                }}
              >
                <LogoutIcon sx={{ fontSize: "30px" }} />
              </IconButton>
            </Tooltip>
          </div>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
