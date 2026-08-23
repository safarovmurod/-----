import { useState } from "react";
import { NavLink } from "react-router";
import { Box, Stack, Typography, Button } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import logo from "../assets/Logo.png";

const footerList = [
  {
    id: 1,
    name: "Buy",
    links: [
      { id: 1, name: "Apartment in Dubai", link: "#" },
      { id: 2, name: "House in Dubai", link: "#" },
      { id: 3, name: "Apartments in Dubai", link: "#" },
      { id: 4, name: "Lofts in Dubai", link: "#" },
      { id: 5, name: "Penthouse in Dubai", link: "#" },
      { id: 6, name: "Villa in Dubai", link: "#" },
    ],
  },
  {
    id: 2,
    name: "Services",
    links: [
      { id: 1, name: "Property management in Dubai, UAE", link: "#" },
      { id: 2, name: "Sell property in Dubai, UAE", link: "#" },
      { id: 3, name: "Rent property in Dubai, UAE", link: "#" },
      { id: 4, name: "Investments in Dubai, UAE", link: "#" },
      { id: 5, name: "Real estate for cryptocurrency in Dubai", link: "#" },
      { id: 6, name: "Moving to Dubai, UAE", link: "#" },
    ],
  },
  {
    id: 3,
    name: "Information",
    links: [
      { id: 1, name: "Video", link: "#" },
      { id: 2, name: "Podcasts", link: "#" },
      { id: 3, name: "Laws", link: "#" },
      { id: 4, name: "Questions and answers", link: "#" },
      { id: 5, name: "Books", link: "#" },
      { id: 6, name: "Articles", link: "#" },
    ],
  },
  {
    id: 4,
    name: "About company",
    links: [
      { id: 1, name: "Jobs", link: "#" },
      { id: 2, name: "Story", link: "#" },
      { id: 3, name: "Licenses", link: "#" },
      { id: 4, name: "Why are we", link: "#" },
      { id: 5, name: "Real estate agency", link: "#" },
    ],
  },
];

const socialIconSx = {
  color: "#FFFFFF",
  fontSize: "20px",
  cursor: "pointer",
  "&:hover": { color: "#FCD54C" },
};

const linkSx = {
  color: "#A6A6A6",
  fontSize: "12px",
  textDecoration: "none",
  lineHeight: 1.9,
  "&:hover": { color: "#FCD54C" },
};

const yellowBtnSx = {
  bgcolor: "#FCD54C",
  color: "#272727",
  px: "24px",
  py: "12px",
  fontSize: "14px",
  fontWeight: 700,
  borderRadius: "0px",
  textTransform: "none",
  whiteSpace: "nowrap",
  "&:hover": { bgcolor: "#FCD54C" },
};

const Footer = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <Box sx={{ width: "100%", bgcolor: "#1E1E1E" }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto", px: { xs: "16px", lg: "24px" }, py: { xs: "30px", lg: "50px" } }}>
        <Stack sx={{ alignItems: { xs: "flex-start", lg: "center" }, mb: { xs: "28px", lg: "44px" } }}>
          <Box
            component="img"
            src={logo}
            alt="DubaiRealty"
            sx={{ height: "44px" }}
          />
        </Stack>
        <Box
          sx={{
            display: { xs: "none", lg: "grid" },
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "24px",
          }}
        >
          {footerList.map((col) => (
            <Stack key={col.id}>
              <Typography sx={{ color: "#FFFFFF", fontSize: "13px", fontWeight: 700, mb: "16px" }}>
                {col.name}
              </Typography>

              {col.links.map((item) => (
                <Typography key={item.id} component={NavLink} to={item.link} sx={linkSx}>
                  {item.name}
                </Typography>
              ))}
            </Stack>
          ))}

          <Stack>
            <Typography sx={{ color: "#FFFFFF", fontSize: "13px", fontWeight: 700, mb: "16px" }}>
              Contact
            </Typography>

            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", lineHeight: 1.9 }}>
              964 Worthington Drive
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", lineHeight: 1.9, mb: "12px" }}>
              Dubai, UAE
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", lineHeight: 1.9, mb: "20px" }}>
              dubairealty@mail.com
            </Typography>

            <Button sx={{ ...yellowBtnSx, alignSelf: "flex-start" }}>Book a consultation</Button>
          </Stack>
        </Box>

        <Box sx={{ display: { xs: "block", lg: "none" } }}>
          {footerList.map((col) => (
            <Box key={col.id} sx={{ borderBottom: "1px solid #3A3A3A" }}>
              <Stack
                direction="row"
                onClick={() => setOpenId(openId === col.id ? null : col.id)}
                sx={{ alignItems: "center", justifyContent: "space-between", py: "16px", cursor: "pointer" }}
              >
                <Typography sx={{ color: "#FFFFFF", fontSize: "14px" }}>{col.name}</Typography>

                {openId === col.id ? (
                  <KeyboardArrowUpIcon sx={{ color: "#9A9A9A", fontSize: "20px" }} />
                ) : (
                  <KeyboardArrowDownIcon sx={{ color: "#9A9A9A", fontSize: "20px" }} />
                )}
              </Stack>

              {openId === col.id && (
                <Stack sx={{ pb: "14px" }}>
                  {col.links.map((item) => (
                    <Typography key={item.id} component={NavLink} to={item.link} sx={linkSx}>
                      {item.name}
                    </Typography>
                  ))}
                </Stack>
              )}
            </Box>
          ))}

          <Stack sx={{ pt: "24px" }}>
            <Typography sx={{ color: "#FFFFFF", fontSize: "14px", mb: "16px" }}>Contact</Typography>

            <Typography sx={{ color: "#A6A6A6", fontSize: "13px", lineHeight: 1.9 }}>
              964 Worthington Drive
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "13px", lineHeight: 1.9, mb: "14px" }}>
              Dubai, UAE
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "13px", lineHeight: 1.9, mb: "24px" }}>
              dubairealty@mail.com
            </Typography>

            <Button sx={{ ...yellowBtnSx, width: "100%" }}>Book a consultation</Button>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ width: "100%", borderTop: "1px solid #3A3A3A" }}>
        <Stack
          direction={{ xs: "column-reverse", lg: "row" }}
          sx={{
            width: "100%",
            maxWidth: "1280px",
            mx: "auto",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: "16px", lg: "0px" },
            px: { xs: "16px", lg: "24px" },
            py: { xs: "24px", lg: "20px" },
          }}
        >
          <Typography sx={{ color: "#8A8A8A", fontSize: "12px" }}>
            Copyright © 2022 Dubai Realty
          </Typography>

          <Stack direction="row" sx={{ gap: "18px" }}>
            <FacebookIcon sx={socialIconSx} />
            <TwitterIcon sx={socialIconSx} />
            <YouTubeIcon sx={socialIconSx} />
            <InstagramIcon sx={socialIconSx} />
            <LinkedInIcon sx={socialIconSx} />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Footer;
