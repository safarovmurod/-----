import { Box, Stack, Typography } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import img from "../../assets/1920x1080.png";
const Expertise = () => {
  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Typography
          sx={{
            color: "#FCD54C",
            fontSize: { xs: "11px", lg: "13px" },
            fontWeight: 600,
            mb: { xs: "14px", lg: "20px" },
          }}
        >
          Our expertise
        </Typography>

        <Typography
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", lg: "620px" },
            color: "#FFFFFF",
            fontSize: { xs: "20px", lg: "34px" },
            fontWeight: 700,
            lineHeight: 1.3,
            mb: { xs: "16px", lg: "26px" },
          }}
        >
          “The best apartment in Dubai” we will find your dream
        </Typography>

        <Typography
          sx={{
            width: "100%",
            maxWidth: { xs: "100%", lg: "620px" },
            color: "#A6A6A6",
            fontSize: { xs: "12px", lg: "13px" },
            lineHeight: 1.9,
            mb: { xs: "24px", lg: "44px" },
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh massa, euismod ut libero id,
          blandit posuere augue. Morbi porta molestie diam egestas ultrices. Phasellus tempus fringilla neque, nec
          viverra orci tristique vel. In efficitur vehicula magna, vitae pellentesque nisl vehicula vel. Aenean vel
          sem ac elit commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum sollicitudin, etiam auctor
          mollis justo eu tincidunt. Aliquam varius varius tortor. Cras id venenatis sem. Quisque ut risus ex. Sed
          et tempor massa. Praesent ac eros hendrerit, congue justo ac, molestie urna. Fusce nec neque vitae dolor
          dapibus elementum. Maecenas nec orci quis sem condimentum dapibus varius a lorem.
        </Typography>

        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: { xs: "220px", lg: "480px" },
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={img}
            alt="Dubai apartment"
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />

          <Stack
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              alignItems: "center",
              justifyContent: "center",
              width: { xs: "44px", lg: "64px" },
              height: { xs: "44px", lg: "64px" },
              borderRadius: "50%",
              bgcolor: "#FCD54C",
              cursor: "pointer",
            }}
          >
            <PlayArrowIcon sx={{ color: "#272727", fontSize: { xs: "24px", lg: "34px" } }} />
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default Expertise;
