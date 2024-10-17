import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MenuIcon from "@mui/icons-material/Menu";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import {
  Home,
  ChevronLeft,
  ChevronRight,
  QuestionAnswer,
  CastConnected,
  ContactPage,
  SupportAgent,
} from "@mui/icons-material";

import ListItemText from "@mui/material/ListItemText";

import { Colors } from "../config/default";
import NavBar from "./navbar";

const drawerWidth = 300;
const closedDrawerWidth = 60;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(0),
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen * 2,
    }),
    marginLeft: `-${closedDrawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create(["margin", "width"], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen * 2,
      }),
      marginLeft: `0`,
    }),
    ...(!open && {
      transition: theme.transitions.create(["margin", "width"], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen * 2,
      }),
      marginLeft: `0`,
    }),
  })
);

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
  background: Colors.PURPLE,
}));

export default function PersistentDrawerLeft({ children }) {
  const theme = useTheme();
  const routeFound = localStorage.getItem("route");
  const [selectedItem, setSelectedItem] = useState(routeFound || "Home");
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const handleItemClick = (text) => {
      //   localStorage.setItem("route", text);
      switch (text) {
        case "Home":
          navigate("/home");
          break;
        case "FAQ":
          navigate("/FAQ");
          break;
        case "How to Use":
          navigate("/HowToUse");
          break;
        default:
          break;
      }
    };

    handleItemClick(selectedItem);
  }, [selectedItem, navigate]);

  const menuItems = [
    { text: "Home", icon: <Home /> },
    { text: "FAQ", icon: <QuestionAnswer /> },
    { text: "How to Use", icon: <CastConnected /> },
    { text: "Contact Support", icon: <ContactPage /> },
    { text: "Contact Settlement Expert", icon: <SupportAgent /> },
  ];

  return (
    <Box
      sx={{
        display: "flex",
      }}
    >
      <CssBaseline />
      <NavBar onClick={handleDrawerOpen} />
      <Drawer
        sx={{
          zIndex: 1,
          width: open ? drawerWidth : closedDrawerWidth,
          flexShrink: 0,
          transition: theme.transitions.create(["width"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : closedDrawerWidth,
            boxSizing: "border-box",
            overflowX: "hidden",
            transition: theme.transitions.create(["width"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          },
        }}
        variant="permanent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          {open ? (
            <IconButton
              size="large"
              onClick={handleDrawerClose}
              sx={{ color: Colors.SKY_BLUE }}
            >
              {theme.direction === "ltr" ? (
                <ChevronLeft
                  sx={{
                    color: Colors.WHITE,
                    backgroundColor: Colors.SKY_BLUE,
                    padding: "0.3rem",
                    borderRadius: "50%",
                    fontSize: "2.5rem",
                  }}
                />
              ) : (
                <ChevronRight
                  sx={{
                    color: Colors.WHITE,
                    backgroundColor: Colors.SKY_BLUE,
                    padding: "0.3rem",
                    borderRadius: "50%",
                    fontSize: "1.8rem",
                  }}
                />
              )}
            </IconButton>
          ) : (
            <IconButton
              size="large"
              edge="start"
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              sx={{ color: Colors.SKY_BLUE }}
            >
              <MenuIcon
                sx={{
                  color: Colors.WHITE,
                  backgroundColor: Colors.SKY_BLUE,
                  padding: "0.3rem",
                  borderRadius: "50%",
                  fontSize: "2.5rem",
                }}
              />
            </IconButton>
          )}
        </DrawerHeader>
        <Divider />

        <List>
          {menuItems.map(({ text, icon }, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                onClick={() => setSelectedItem(text)}
                sx={{
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                  color: selectedItem === text ? Colors.SKY_BLUE : "inherit",
                  ":hover": {
                    backgroundColor: Colors.WHITE,
                    color: Colors.SKY_BLUE,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                    color:
                      selectedItem === text
                        ? Colors.PURPLE
                        : Colors.SECONDARY_TEXT,
                  }}
                >
                  {icon}
                </ListItemIcon>

                <ListItemText
                  primary={text}
                  sx={{
                    opacity: open ? 1 : 0,
                    fontFamily: "Nunito !important",
                    color:
                      selectedItem === text
                        ? Colors.PURPLE
                        : Colors.SECONDARY_TEXT,
                  }}
                />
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
