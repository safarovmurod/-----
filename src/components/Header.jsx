import { useState } from "react";
import { NavLink } from "react-router";
import { Box, Stack, Typography, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { buyList, navList } from "../data/api";
import logo from "../assets/Logo.png";

const yellowBtnSx = {
  bgcolor: "#FCD54C",
  color: "#272727",
  px: "20px",
  py: "10px",
  fontSize: "14px",
  fontWeight: 600,
  borderRadius: "0px",
  textTransform: "none",
  whiteSpace: "nowrap",
  "&:hover": { bgcolor: "#FCD54C" },
};

const Header = () => {
  const [openBuy, setOpenBuy] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [openBuyMobile, setOpenBuyMobile] = useState(false);

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727" }}>

      <Stack
        direction="row"
        sx={{
          display: { xs: "none", lg: "flex" },
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1280px",
          mx: "auto",
          px: "24px",
          py: "18px",
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", gap: "40px" }}>
          <Box component={NavLink} to="/" sx={{ display: "block" }}>
            <Box component="img" src={logo} alt="DubaiRealty" sx={{ height: "44px", display: "block" }} />
          </Box>

          <Stack direction="row" sx={{ alignItems: "center", gap: "28px" }}>
            <Box sx={{ position: "relative" }}>
              <Stack
                direction="row"
                onClick={() => setOpenBuy(!openBuy)}
                sx={{
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer",
                  color: openBuy ? "#FCD54C" : "#FFFFFF",
                  "&:hover": { color: "#FCD54C" },
                }}
              >
                <Typography sx={{ fontSize: "14px" }}>BUY</Typography>
                {openBuy ? (
                  <KeyboardArrowUpIcon sx={{ fontSize: "18px" }} />
                ) : (
                  <KeyboardArrowDownIcon sx={{ fontSize: "18px" }} />
                )}
              </Stack>

              {openBuy && (
                <Stack
                  sx={{
                    position: "absolute",
                    top: "34px",
                    left: "0px",
                    minWidth: "220px",
                    bgcolor: "#FFFFFF",
                    py: "6px",
                    zIndex: 20,
                  }}
                >
                  {buyList.map((sub) => (
                    <Typography
                      key={sub.id}
                      onClick={() => setOpenBuy(false)}
                      sx={{
                        px: "16px",
                        py: "10px",
                        color: "#272727",
                        fontSize: "14px",
                        cursor: "pointer",
                        "&:hover": { bgcolor: "#FCD54C" },
                      }}
                    >
                      {sub.name}
                    </Typography>
                  ))}
                </Stack>
              )}
            </Box>

            {navList.map((item) => (
              <Typography
                key={item.id}
                component={NavLink}
                to={item.link}
                sx={{
                  color: "#FFFFFF",
                  fontSize: "14px",
                  textDecoration: "none",
                  "&:hover": { color: "#FCD54C" },
                  "&.active": { color: "#FCD54C" },
                }}
              >
                {item.name}
              </Typography>
            ))}
          </Stack>
        </Stack>

        <Stack direction="row" sx={{ alignItems: "center", gap: "24px" }}>
          <Button sx={yellowBtnSx}>Book a consultation</Button>

          <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
            <Typography sx={{ color: "#FCD54C", fontSize: "14px", cursor: "pointer" }}>EN</Typography>
            <Typography sx={{ color: "#8A8A8A", fontSize: "14px", cursor: "pointer" }}>RU</Typography>
          </Stack>

          <Typography sx={{ color: "#FFFFFF", fontSize: "14px", whiteSpace: "nowrap" }}>
            +7 (212) 674-25-10
          </Typography>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        sx={{
          display: { xs: "flex", lg: "none" },
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          px: "16px",
          py: "14px",
        }}
      >
        <Box component={NavLink} to="/" sx={{ display: "block" }}>
          <Box component="img" src={logo} alt="DubaiRealty" sx={{ height: "40px", display: "block" }} />
        </Box>

        <Stack direction="row" sx={{ alignItems: "center", gap: "16px" }}>
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Button sx={yellowBtnSx}>Book a consultation</Button>
          </Box>

          <Stack direction="row" sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: "8px" }}>
            <Typography sx={{ color: "#FCD54C", fontSize: "14px" }}>EN</Typography>
            <Typography sx={{ color: "#8A8A8A", fontSize: "14px" }}>RU</Typography>
          </Stack>

          <Typography
            sx={{ display: { xs: "none", md: "block" }, color: "#FFFFFF", fontSize: "14px", whiteSpace: "nowrap" }}
          >
            +7 (212) 674-25-10
          </Typography>

          <IconButton onClick={() => setOpenMenu(true)} sx={{ color: "#FFFFFF", p: "0px" }}>
            <MenuIcon sx={{ fontSize: "30px" }} />
          </IconButton>
        </Stack>
      </Stack>

      {openMenu && (
        <Box
          sx={{
            position: "fixed",
            top: "0px",
            left: "0px",
            width: "100%",
            height: "100%",
            bgcolor: "#272727",
            overflowY: "auto",
            zIndex: 1300,
          }}
        >
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between", px: "16px", py: "14px" }}
          >
            <Box
              component={NavLink}
              to="/"
              onClick={() => setOpenMenu(false)}
              sx={{ display: "block" }}
            >
              <Box component="img" src={logo} alt="DubaiRealty" sx={{ height: "40px", display: "block" }} />
            </Box>

            <Stack direction="row" sx={{ alignItems: "center", gap: "16px" }}>
              <Box sx={{ display: { xs: "none", md: "block" } }}>
                <Button sx={yellowBtnSx}>Book a consultation</Button>
              </Box>

              <Stack direction="row" sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: "8px" }}>
                <Typography sx={{ color: "#FCD54C", fontSize: "14px" }}>EN</Typography>
                <Typography sx={{ color: "#8A8A8A", fontSize: "14px" }}>RU</Typography>
              </Stack>

              <Typography
                sx={{ display: { xs: "none", md: "block" }, color: "#FFFFFF", fontSize: "14px", whiteSpace: "nowrap" }}
              >
                +7 (212) 674-25-10
              </Typography>

              <IconButton onClick={() => setOpenMenu(false)} sx={{ color: "#FFFFFF", p: "0px" }}>
                <CloseIcon sx={{ fontSize: "28px" }} />
              </IconButton>
            </Stack>
          </Stack>

          <Stack sx={{ px: "24px", pt: "40px" }}>
            <Stack
              direction="row"
              onClick={() => setOpenBuyMobile(!openBuyMobile)}
              sx={{ alignItems: "center", gap: "8px", cursor: "pointer" }}
            >
              <Typography sx={{ color: "#FCD54C", fontSize: "28px", fontWeight: 600 }}>
                BUY
              </Typography>
              {openBuyMobile ? (
                <KeyboardArrowUpIcon sx={{ color: "#FCD54C", fontSize: "24px" }} />
              ) : (
                <KeyboardArrowDownIcon sx={{ color: "#FCD54C", fontSize: "24px" }} />
              )}
            </Stack>

            {openBuyMobile && (
              <Stack sx={{ gap: "10px", pl: "12px", pt: "14px" }}>
                {buyList.map((sub) => (
                  <Typography
                    key={sub.id}
                    sx={{
                      color: "#FFFFFF",
                      fontSize: "14px",
                      cursor: "pointer",
                      "&:hover": { color: "#FCD54C" },
                    }}
                  >
                    {sub.name}
                  </Typography>
                ))}
              </Stack>
            )}

            <Stack sx={{ gap: "18px", pt: "24px" }}>
              {navList.map((item) => (
                <Typography
                  key={item.id}
                  component={NavLink}
                  to={item.link}
                  onClick={() => setOpenMenu(false)}
                  sx={{
                    color: "#FFFFFF",
                    fontSize: "28px",
                    fontWeight: 600,
                    textDecoration: "none",
                    "&.active": { color: "#FCD54C" },
                  }}
                >
                  {item.name}
                </Typography>
              ))}
            </Stack>
          </Stack>

          <Stack sx={{ display: { xs: "flex", md: "none" }, px: "24px", pt: "48px", pb: "32px" }}>
            <Box sx={{ width: "100%", height: "1px", bgcolor: "#FCD54C", mb: "28px" }} />

            <Button sx={{ ...yellowBtnSx, alignSelf: "center", mb: "20px" }}>
              Book a consultation
            </Button>

            <Typography sx={{ color: "#FFFFFF", fontSize: "14px", textAlign: "center", mb: "14px" }}>
              +7 (212) 674-25-10
            </Typography>

            <Stack direction="row" sx={{ justifyContent: "center", gap: "10px" }}>
              <Typography sx={{ color: "#FCD54C", fontSize: "14px" }}>EN</Typography>
              <Typography sx={{ color: "#8A8A8A", fontSize: "14px" }}>RU</Typography>
            </Stack>
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default Header;
