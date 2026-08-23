import { Box, Stack, Typography } from "@mui/material";

const ContactMap = () => {
  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Typography
          sx={{ color: "#FFFFFF", fontSize: { xs: "26px", lg: "40px" }, fontWeight: 700, mb: { xs: "24px", lg: "40px" } }}
        >
          Contact
        </Typography>

        <Box sx={{ position: "relative", width: "100%" }}>

          <Box
            component="iframe"
            src="https://yandex.ru/map-widget/v1/?ll=68.787000%2C38.559800&z=13"
            title="Dushanbe map"
            sx={{
              width: "100%",
              height: { xs: "300px", lg: "520px" },
              border: "none",
              display: "block",
            }}
          />

          <Stack
            sx={{
              position: { xs: "static", lg: "absolute" },
              top: "50%",
              left: "40px",
              transform: { xs: "none", lg: "translateY(-50%)" },
              width: { xs: "100%", lg: "340px" },
              bgcolor: "#272727",
              px: { xs: "22px", lg: "30px" },
              py: { xs: "26px", lg: "34px" },
              mt: { xs: "16px", lg: "0px" },
            }}
          >
            <Typography sx={{ color: "#FFFFFF", fontSize: "16px", fontWeight: 700, mb: "12px" }}>
              Dushanbe,{" "}
              <Box component="span" sx={{ color: "#FCD54C" }}>
                Tajikistan
              </Box>
            </Typography>

            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", lineHeight: 1.8, mb: "20px" }}>
              Rudaki Avenue 105, second floor, office 12. Entrance from the courtyard side.
            </Typography>

            <Typography sx={{ color: "#FFFFFF", fontSize: "20px", fontWeight: 700, mb: "24px" }}>
              +992 (0) 344 956 4050
            </Typography>

            <Box sx={{ width: "100%", height: "1px", bgcolor: "#4A4A4A", mb: "20px" }} />

            <Typography sx={{ color: "#FFFFFF", fontSize: "12px", fontWeight: 700, mb: "4px" }}>
              Email:
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", mb: "16px" }}>
              dubairealty@mail.com
            </Typography>

            <Typography sx={{ color: "#FFFFFF", fontSize: "12px", fontWeight: 700, mb: "4px" }}>
              Follow us:
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "12px", mb: "16px" }}>
              Facebook · Instagram · LinkedIn
            </Typography>

            <Typography sx={{ color: "#FFFFFF", fontSize: "12px", fontWeight: 700, mb: "4px" }}>
              Work hours:
            </Typography>
            <Typography sx={{ color: "#A6A6A6", fontSize: "12px" }}>
              Monday — Friday, 9:00 — 18:00
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactMap;
