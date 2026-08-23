import { Box, Stack, Typography, Button, TextField } from "@mui/material";
import bgImage from "../assets/Rectangle 868.png";

const ContactBanner = () => {
  return (
    <Box
      sx={{
        width: "100%",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        bgcolor: "#FCD54C",
        px: { xs: "16px", lg: "24px" },
        py: { xs: "36px", md: "50px", lg: "70px" },
      }}
    >
      <Stack sx={{ width: "100%", maxWidth: "1280px", mx: "auto", alignItems: "center" }}>

        <Typography
          sx={{
            color: "#272727",
            fontSize: { xs: "12px", md: "13px", lg: "14px" },
            fontWeight: 700,
            mb: { xs: "10px", lg: "14px" },
          }}
        >
          Do you have any questions?
        </Typography>

        <Typography
          sx={{
            color: "#272727",
            fontSize: { xs: "34px", md: "48px", lg: "64px" },
            fontWeight: 700,
            lineHeight: 1.1,
            mb: { xs: "24px", md: "30px", lg: "40px" },
          }}
        >
          Contact us
        </Typography>

        <Stack direction="row" sx={{ width: "100%", maxWidth: { xs: "100%", md: "560px", lg: "660px" } }}>
          <TextField
            placeholder="Enter your mail"
            sx={{
              flex: 1,
              bgcolor: "#FFFFFF",
              "& .MuiOutlinedInput-root": {
                borderRadius: "0px",
                height: { xs: "48px", md: "52px", lg: "56px" },
              },
              "& fieldset": { border: "none" },
              "& input": {
                fontSize: { xs: "13px", lg: "14px" },
                color: "#272727",
                px: { xs: "14px", lg: "20px" },
              },
            }}
          />

          <Button
            sx={{
              width: { xs: "100px", md: "120px", lg: "140px" },
              height: { xs: "48px", md: "52px", lg: "56px" },
              bgcolor: "#272727",
              color: "#FFFFFF",
              fontSize: { xs: "13px", lg: "15px" },
              fontWeight: 700,
              borderRadius: "0px",
              textTransform: "none",
              whiteSpace: "nowrap",
              "&:hover": { bgcolor: "#272727" },
            }}
          >
            Send
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ContactBanner;
