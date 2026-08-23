import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const tableList = [
  { id: 1, name: "Real estate advertising", full: true, partial: true },
  { id: 2, name: "Search for tenants", full: true, partial: true },
  { id: 3, name: "Conclusion of a lease agreement", full: true, partial: true },
  { id: 4, name: "Getting paid", full: true, partial: true },
  { id: 5, name: "Key handover", full: true, partial: true },
  { id: 6, name: "Payment processing", full: true, partial: true },
  { id: 7, name: "Dealing with repair requests", full: true, partial: true },
  { id: 8, name: "DEWA connection (electricity/water)", full: true, partial: true },
  { id: 9, name: "Registration of the rental agreement Ejari", full: true, partial: true },
  { id: 10, name: "Separate administrator", full: false, partial: true },
  { id: 11, name: "Detailed inspection of the object", full: false, partial: true },
  { id: 12, name: "Property preparation before arrival", full: false, partial: true },
  { id: 13, name: "Reporting", full: false, partial: true },
  { id: 14, name: "Repair Request Management", full: false, partial: true },
  { id: 15, name: "Repair management", full: false, partial: true },
];

const proposeList = [
  {
    id: 1,
    img: "https://picsum.photos/seed/prop1/600/500",
    name: "Mortgage Registration",
    text: "A person applying for a mortgage in the United Arab Emirates must meet the following requirements.",
  },
  {
    id: 2,
    img: "https://picsum.photos/seed/prop2/600/500",
    name: "Mortgage Registration",
    text: "The bank checks your income for the last six months and the papers of your current work place.",
  },
  {
    id: 3,
    img: "https://picsum.photos/seed/prop3/600/500",
    name: "Mortgage Registration",
    text: "The first payment is usually twenty percent, and the rest is divided over the years you choose.",
  },
];

const AboutServices = () => {
  const [activeId, setActiveId] = useState(null);

  return (
    <Box sx={{marginTop:"100px" ,width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, pb: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1110px", mx: "auto" }}>

        <Box sx={{ width: "100%", overflowX: "auto", mb: { xs: "40px", lg: "70px" } }}>
          <Box sx={{ minWidth: "560px" }}>

            <Stack direction="row" sx={{ bgcolor: "#FCD54C", px: "16px", py: "12px" }}>
              <Typography sx={{ flex: 2, color: "#272727", fontSize: { xs: "11px", lg: "12px" }, fontWeight: 700 }}>
                Included in the package
              </Typography>
              <Typography
                sx={{ flex: 1, color: "#272727", fontSize: { xs: "11px", lg: "12px" }, fontWeight: 700, textAlign: "center" }}
              >
                Complete management
              </Typography>
              <Typography
                sx={{ flex: 1, color: "#272727", fontSize: { xs: "11px", lg: "12px" }, fontWeight: 700, textAlign: "center" }}
              >
                Partial control
              </Typography>
            </Stack>

            {tableList.map((item) => (
              <Stack
                key={item.id}
                direction="row"
                sx={{
                  alignItems: "center",
                  bgcolor: item.id % 2 === 0 ? "#2E2E2E" : "#333333",
                  px: "16px",
                  py: "10px",
                }}
              >
                <Typography sx={{ flex: 2, color: "#FFFFFF", fontSize: { xs: "11px", lg: "12px" } }}>
                  {item.name}
                </Typography>

                <Box sx={{ flex: 1, textAlign: "center" }}>
                  {item.full && <CheckIcon sx={{ color: "#FCD54C", fontSize: "16px" }} />}
                </Box>

                <Box sx={{ flex: 1, textAlign: "center" }}>
                  {item.partial && <CheckIcon sx={{ color: "#FCD54C", fontSize: "16px" }} />}
                </Box>
              </Stack>
            ))}
          </Box>
        </Box>

        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", mb: { xs: "20px", lg: "32px" } }}
        >
          <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "18px", lg: "24px" }, fontWeight: 700 }}>
            We will also propose
          </Typography>

          <Stack direction="row" sx={{ alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <Typography sx={{ color: "#9A9A9A", fontSize: { xs: "11px", lg: "12px" }, whiteSpace: "nowrap" }}>
              View all services
            </Typography>
            <ArrowForwardIosIcon sx={{ color: "#9A9A9A", fontSize: "11px" }} />
          </Stack>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: { xs: "14px", lg: "20px" },
          }}
        >
          {proposeList.map((item) => (
            <Box
              key={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: "200px", lg: "230px" },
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
                  fontSize: { xs: "14px", lg: "15px" },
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
                  bgcolor: "#FCD54C",
                  px: "22px",
                  py: "24px",
                }}
              >
                <Box>
                  <Typography sx={{ color: "#272727", fontSize: { xs: "14px", lg: "15px" }, fontWeight: 700, mb: "14px" }}>
                    {item.name}
                  </Typography>
                  <Typography sx={{ color: "#272727", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.7 }}>
                    {item.text}
                  </Typography>
                </Box>

                <Stack direction="row" sx={{ alignItems: "center", gap: "8px" }}>
                  <Typography sx={{ color: "#272727", fontSize: "12px", fontWeight: 700 }}>
                    Learn more
                  </Typography>
                  <ArrowForwardIosIcon sx={{ color: "#272727", fontSize: "12px" }} />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default AboutServices;
