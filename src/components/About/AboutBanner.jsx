import { Box, Stack, Typography } from "@mui/material";
import bannerImg from "../../assets/1920x1080.png";

const AboutBanner = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "220px", md: "360px", lg: "500px" },
        backgroundImage: `url(${bannerImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "0px",
          left: "0px",
          width: "100%",
          height: "100%",
          bgcolor: "#272727",
          opacity: 0.45,
        }}
      />

      <Stack
        sx={{
          position: "relative",
          justifyContent: "flex-end",
          width: "100%",
          maxWidth: "1280px",
          height: "100%",
          mx: "auto",
          px: { xs: "16px", lg: "24px" },
          pb: { xs: "24px", md: "36px", lg: "56px" },
        }}
      >
        <Typography
          sx={{ color: "#FFFFFF", fontSize: { xs: "11px", md: "13px", lg: "14px" }, mb: { xs: "8px", lg: "12px" } }}
        >
          Rent
        </Typography>

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "20px", md: "32px", lg: "44px" },
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          Furnished Apartments
        </Typography>

        <Typography
          sx={{
            color: "#FCD54C",
            fontSize: { xs: "20px", md: "32px", lg: "44px" },
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          in Dubai
        </Typography>
      </Stack>
    </Box>
  );
};

export default AboutBanner;
