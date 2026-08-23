import { Box, Stack, Typography } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { heroCards } from "../../data/api";
import slider1 from "../../assets/slider1.png";

const Hero = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "auto", lg: "971px" },
        bgcolor: "#272727",
      }}
    >

      <Box
        sx={{
          position: { xs: "static", lg: "absolute" },
           backgroundImage: `url(${slider1})`,
          top: "0px",
          left: "0px",
          width: "100%",
          height: { xs: "420px", lg: "100%" },
          backgroundSize: "cover",
          backgroundPosition: "center",
          bgcolor: "#3A3A3A",
        }}
      />

      <Box
        sx={{
          position: { xs: "absolute", lg: "relative" },
          top: { xs: "0px", lg: "auto" },
          left: { xs: "0px", lg: "auto" },
          width: "100%",
          maxWidth: "1280px",
          mx: "auto",
          px: { xs: "16px", lg: "24px" },
          pt: { xs: "40px", lg: "150px" },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", lg: "620px" },
            border: "1px solid #FCD54C",
            px: { xs: "20px", lg: "40px" },
            py: { xs: "24px", lg: "40px" },
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "11px", lg: "13px" },
              letterSpacing: "2px",
              mb: { xs: "12px", lg: "20px" },
            }}
          >
            LOREM IPSUM
          </Typography>

          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "26px", lg: "56px" },
              fontWeight: 400,
              lineHeight: 1.2,
            }}
          >
            Welcome Home
          </Typography>

          <Typography
            sx={{
              color: "#FCD54C",
              fontSize: { xs: "26px", lg: "56px" },
              fontWeight: 400,
              lineHeight: 1.2,
              mb: { xs: "20px", lg: "36px" },
            }}
          >
            To{" "}
            <Box component="span" sx={{ color: "#FFFFFF" }}>
              Luxury
            </Box>
          </Typography>

          <Typography
            sx={{
              display: "inline-block",
              color: "#FCD54C",
              fontSize: { xs: "13px", lg: "15px" },
              fontWeight: 600,
              borderBottom: "1px solid #FCD54C",
              pb: "4px",
              cursor: "pointer",
            }}
          >
            Book a consultation
          </Typography>
        </Box>
      </Box>

      <Stack
        sx={{
          display: { xs: "none", lg: "flex" },
          position: "absolute",
          top: "40px",
          right: "24px",
          gap: "14px",
          color: "#FFFFFF",
        }}
      >
        <FacebookIcon sx={{ fontSize: "20px", cursor: "pointer" }} />
        <TwitterIcon sx={{ fontSize: "20px", cursor: "pointer" }} />
        <YouTubeIcon sx={{ fontSize: "20px", cursor: "pointer" }} />
        <InstagramIcon sx={{ fontSize: "20px", cursor: "pointer" }} />
        <LinkedInIcon sx={{ fontSize: "20px", cursor: "pointer" }} />
      </Stack>

      <Box
        sx={{
          position: { xs: "static", lg: "absolute" },
          bottom: "0px",
          left: "0px",
          width: "100%",
        }}
      >
        <Stack
          direction={{ xs: "column", lg: "row" }}
          sx={{
            width: "100%",
            maxWidth: "1280px",
            mx: "auto",
            alignItems: { xs: "stretch", lg: "stretch" },
          }}
        >

          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              gap: "16px",
              px: { xs: "16px", lg: "24px" },
              py: { xs: "20px", lg: "0px" },
              minWidth: { lg: "180px" },
            }}
          >
            <Typography
              sx={{ color: "#FFFFFF", fontSize: "12px", letterSpacing: "1px", cursor: "pointer" }}
            >
              PREV
            </Typography>
            <Box sx={{ width: "1px", height: "16px", bgcolor: "#7A7A7A" }} />
            <Typography
              sx={{ color: "#FFFFFF", fontSize: "12px", letterSpacing: "1px", cursor: "pointer" }}
            >
              NEXT
            </Typography>
          </Stack>

          <Stack
            direction="row"
            sx={{
              flex: 1,
              bgcolor: "#272727",
              px: { xs: "16px", lg: "0px" },
              py: { xs: "24px", lg: "30px" },
            }}
          >
            {heroCards.map((card) => (
              <Stack
                key={card.id}
                direction="row"
                sx={{
                  flex: 1,
                  alignItems: "center",
                  gap: { xs: "8px", lg: "14px" },
                  px: { xs: "6px", lg: "24px" },
                  borderLeft: "1px solid #4A4A4A",
                }}
              >
                <Typography
                  sx={{
                    color: card.id === 1 ? "#FCD54C" : "#FFFFFF",
                    fontSize: { xs: "26px", lg: "34px" },
                    fontWeight: 600,
                  }}
                >
                  {card.number}
                </Typography>

                <Box>
                  <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "11px", lg: "13px" } }}>
                    {card.title}
                  </Typography>
                  <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "11px", lg: "13px" } }}>
                    {card.text}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Hero;
