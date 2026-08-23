import { useParams, NavLink } from "react-router";
import { Box, Stack, Typography } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { blogList } from "../../data/api";

const BlogInfo = () => {
  const { id } = useParams();

  const item = blogList.find((el) => el.id === Number(id));

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "900px", mx: "auto" }}>

        <Stack
          direction="row"
          component={NavLink}
          to="/blog"
          sx={{ alignItems: "center", gap: "8px", textDecoration: "none", mb: "26px" }}
        >
          <ArrowBackIosIcon sx={{ color: "#FCD54C", fontSize: "12px" }} />
          <Typography sx={{ color: "#FCD54C", fontSize: "13px", fontWeight: 700 }}>Back to blog</Typography>
        </Stack>

        {!item && (
          <Typography sx={{ color: "#A6A6A6", fontSize: "14px" }}>Ёфт нашуд</Typography>
        )}

        {item && (
          <Box>
            <Box
              component="img"
              src={item.img}
              alt={item.name}
              sx={{ width: "100%", height: { xs: "220px", lg: "400px" }, objectFit: "cover", display: "block", mb: "26px" }}
            />

            <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "22px", lg: "30px" }, fontWeight: 700, mb: "20px" }}>
              {item.name}
            </Typography>

            <Typography sx={{ color: "#A6A6A6", fontSize: "13px", lineHeight: 1.9 }}>
              {item.text}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default BlogInfo;
