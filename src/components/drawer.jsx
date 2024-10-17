import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Home,
  QuestionAnswer,
  CastConnected,
  ContactPage,
  SupportAgent,
} from "@mui/icons-material";
import { Colors } from "../config/default";
import NavBar from "./navbar";
import logo from "../assets/appLogo.png";
import { useMediaQuery } from "@mui/material";

const drawerWidth = 300;

const Main = styled("main")(({ open }) => ({
  flexGrow: 1,
  padding: 0,
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  justifyContent: "flex-end",
  background: Colors.PURPLE,
  ...theme.mixins.toolbar,
}));

export default function PersistentDrawerLeft({ children }) {
  const theme = useTheme();
  const routeFound = localStorage.getItem("route");
  const [selectedItem, setSelectedItem] = useState(routeFound || "Home");
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const smallScreen = useMediaQuery("(max-width:900px)");

  const navigateHome = () => {
    localStorage.setItem("route", "home");
    navigate("/home");
  };

  const DrawerTabs = [
    { text: "Home", icon: <Home /> },
    { text: "FAQ", icon: <QuestionAnswer /> },
    { text: "How to Use", icon: <CastConnected /> },
    { text: "Contact Support", icon: <ContactPage /> },
    { text: "Contact Settlement Expert", icon: <SupportAgent /> },
  ];

  useEffect(() => {
    const handleItemClick = (text) => {
      localStorage.setItem("route", text);
      const routes = {
        Home: "/home",
        FAQ: "/faq",
        "How to Use": "/usage",
        "Contact Support": "/support",
        "Contact Settlement Expert": "/contact",
      };
      navigate(routes[text]);
    };

    handleItemClick(selectedItem);
  }, [selectedItem, navigate]);

  useEffect(() => {
    if (smallScreen) {
      setOpen(false);
    }
  }, [smallScreen]);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <NavBar />
      <IconButton
        onClick={() => setOpen(!open)}
        sx={{
          position: "fixed",
          top: "10px",
          transition: "left 0.3s ease",
          zIndex: 1300,
          left: "10px",
        }}
      >
        <MenuIcon sx={{ color: Colors.WHITE }} />
      </IconButton>

      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          width: open ? drawerWidth : "10px",
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : 60,
            overflowX: "hidden",
            transition: "width 0.3s ease",
          },
        }}
      >
        <DrawerHeader />
        <div
          style={{
            width: "100%",
            paddingLeft: "10px",
            margin: "1rem 0rem",
          }}
        >
          <img
            onClick={navigateHome}
            style={{ cursor: "pointer" }}
            src={logo}
            alt="App Logo"
            height={50}
            width={150}
          />
        </div>

        <List>
          {DrawerTabs.map(({ text, icon }) => (
            <ListItem key={text} disablePadding>
              <ListItemButton
                onClick={() => setSelectedItem(text)}
                selected={selectedItem === text}
                sx={{
                  justifyContent: open ? "initial" : "center",
                  color: selectedItem === text ? Colors.PURPLE : Colors.BLACK,
                }}
              >
                <ListItemIcon
                  sx={{
                    color: selectedItem === text ? Colors.PURPLE : Colors.BLACK,
                  }}
                >
                  {icon}
                </ListItemIcon>
                {open && <ListItemText primary={text} />}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Main open={open}>
        <DrawerHeader />
        {children}
      </Main>
    </Box>
  );
}
