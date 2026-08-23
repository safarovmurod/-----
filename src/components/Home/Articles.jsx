import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { articleList } from "../../data/api";

const perPage = 3;

const Articles = () => {
  const [page, setPage] = useState(1);
  const [activeId, setActiveId] = useState(null);

  const pageCount = Math.ceil(articleList.length / perPage);
  const start = (page - 1) * perPage;
  const shown = articleList.slice(start, start + perPage);

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", mb: { xs: "24px", lg: "40px" } }}
        >
          <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "22px", lg: "30px" }, fontWeight: 700 }}>
            Useful articles
          </Typography>

          <Stack direction="row" sx={{ alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <Typography sx={{ color: "#9A9A9A", fontSize: { xs: "12px", lg: "13px" }, whiteSpace: "nowrap" }}>
              View all articles
            </Typography>
            <ArrowForwardIosIcon sx={{ color: "#9A9A9A", fontSize: "12px" }} />
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr", lg: "repeat(3, 1fr)" },
            gap: { xs: "14px", lg: "20px" },
          }}
        >
          {shown.map((item) => (
            <Box
              key={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: "240px", lg: "300px" },
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={item.img}
                alt={item.name}
                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />

              <Typography
                sx={{
                  position: "absolute",
                  left: "20px",
                  bottom: "20px",
                  color: "#FFFFFF",
                  fontSize: { xs: "14px", lg: "16px" },
                  fontWeight: 700,
                }}
              >
                {item.name}
              </Typography>

              <Stack
                sx={{
                  display: activeId === item.id ? "flex" : "none",
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "100%",
                  height: "100%",
                  justifyContent: "space-between",
                  bgcolor: "#1E1E1E",
                  px: { xs: "18px", lg: "24px" },
                  py: { xs: "20px", lg: "26px" },
                }}
              >
                <Box>
                  <Typography sx={{ color: "#9A9A9A", fontSize: "11px", mb: "12px" }}>
                    {item.date}
                  </Typography>
                  <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "15px", lg: "17px" }, fontWeight: 700, mb: "14px" }}>
                    {item.name}
                  </Typography>
                  <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.8 }}>
                    {item.text}
                  </Typography>
                </Box>

                <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
                  <Typography sx={{ color: "#FCD54C", fontSize: { xs: "12px", lg: "13px" }, fontWeight: 700 }}>
                    Learn more
                  </Typography>
                  <ArrowForwardIosIcon sx={{ color: "#FCD54C", fontSize: "12px" }} />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Box>

        <Stack direction="row" sx={{ justifyContent: "center", gap: "8px", mt: { xs: "24px", lg: "36px" } }}>
          {Array.from({ length: pageCount }).map((_, i) => (
            <Box
              key={i}
              onClick={() => {
                setPage(i + 1);
                setActiveId(null);
              }}
              sx={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                bgcolor: page === i + 1 ? "#FCD54C" : "#5A5A5A",
                cursor: "pointer",
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default Articles;
