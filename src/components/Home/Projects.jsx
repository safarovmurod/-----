import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { projectFilters, projectList } from "../../data/api";

const perPage = 4;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [activeId, setActiveId] = useState(null);

  const filtered =
    activeFilter === "all"
      ? projectList
      : projectList.filter((item) => item.category === activeFilter);

  const pageCount = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const shown = filtered.slice(start, start + perPage);

  const handleFilter = (value) => {
    setActiveFilter(value);
    setPage(1);
    setActiveId(null);
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Stack
          direction={{ xs: "column", lg: "row" }}
          sx={{
            alignItems: { xs: "flex-start", lg: "center" },
            justifyContent: "space-between",
            gap: { xs: "16px", lg: "0px" },
            mb: { xs: "24px", lg: "40px" },
          }}
        >
          <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "22px", lg: "30px" }, fontWeight: 700 }}>
            Latest projects
          </Typography>

          <Stack direction="row" sx={{ alignItems: "center", gap: { xs: "16px", lg: "26px" } }}>
            {projectFilters.map((item) => (
              <Typography
                key={item.id}
                onClick={() => handleFilter(item.value)}
                sx={{
                  color: activeFilter === item.value ? "#FCD54C" : "#FFFFFF",
                  fontSize: { xs: "12px", lg: "14px" },
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  "&:hover": { color: "#FCD54C" },
                }}
              >
                {item.name}
              </Typography>
            ))}

            <Typography
              sx={{
                color: "#9A9A9A",
                fontSize: { xs: "12px", lg: "14px" },
                cursor: "pointer",
                whiteSpace: "nowrap",
                "&:hover": { color: "#FCD54C" },
              }}
            >
              View all projects
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" },
            gap: { xs: "10px", lg: "16px" },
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
                height: { xs: "200px", lg: "380px" },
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
                  left: { xs: "10px", lg: "20px" },
                  bottom: { xs: "10px", lg: "20px" },
                  color: "#FFFFFF",
                  fontSize: { xs: "14px", lg: "20px" },
                  fontWeight: 700,
                }}
              >
                {item.name}
              </Typography>

              <Stack
                className="hoverBox"
                sx={{
                  display: activeId === item.id ? "flex" : "none",
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "100%",
                  height: "100%",
                  justifyContent: "space-between",
                  bgcolor: "#FCD54C",
                  px: { xs: "12px", lg: "24px" },
                  py: { xs: "14px", lg: "26px" },
                }}
              >
                <Box>
                  <Typography
                    sx={{ color: "#272727", fontSize: { xs: "14px", lg: "20px" }, fontWeight: 700, mb: { xs: "8px", lg: "18px" } }}
                  >
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: "#272727", fontSize: { xs: "10px", lg: "13px" }, lineHeight: 1.6 }}>
                    {item.text}
                  </Typography>
                </Box>

                <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
                  <Typography sx={{ color: "#272727", fontSize: { xs: "11px", lg: "14px" }, fontWeight: 700 }}>
                    See project
                  </Typography>
                  <ArrowForwardIosIcon sx={{ color: "#272727", fontSize: { xs: "11px", lg: "14px" } }} />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Box>

        <Stack direction="row" sx={{ justifyContent: "center", gap: "8px", mt: { xs: "24px", lg: "40px" } }}>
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

export default Projects;
