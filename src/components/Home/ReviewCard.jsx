import { Box, Stack, Typography } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

const ReviewCard = ({ item }) => {
  return (
    <Box
      sx={{
        height: "100%",
        border: "1px solid #FCD54C",
        px: { xs: "20px", lg: "26px" },
        py: { xs: "22px", lg: "26px" },
      }}
    >
      <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between", mb: "16px" }}>
        <Box
          component="img"
          src={item.avatar}
          alt={item.name}
          sx={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover", display: "block" }}
        />
        <FormatQuoteIcon sx={{ color: "#FCD54C", fontSize: "40px" }} />
      </Stack>

      <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "16px", lg: "18px" }, fontWeight: 700, mb: "4px" }}>
        {item.name}
      </Typography>

      <Typography sx={{ color: "#9A9A9A", fontSize: "12px", mb: "16px" }}>
        {item.role}{" "}
        <Box component="span" sx={{ color: "#FCD54C" }}>
          {item.company}
        </Box>
      </Typography>

      <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9 }}>
        {item.text}
      </Typography>
    </Box>
  );
};

export default ReviewCard;
