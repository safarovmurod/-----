import { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const faqList = [
  {
    id: 1,
    title: "The largest and oldest Quotations Page on the Web with about 30 categories",
    text: "Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisl. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat. Nunc in venenatis orci.",
  },
  {
    id: 2,
    title: "A huge collection of inspirational Quotations, thoughts of greatest minds in history",
    text: "Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel. Curabitur eget lectus lectus. Pellentesque malesuada, felis at accumsan interdum, nisl mi fermentum est, eu suscipit dui lorem a dui. Aliquam rhoncus risus in leo vestibulum efficitur.",
  },
  {
    id: 3,
    title: "Quotations from the great works of literature",
    text: "Suspendisse tortor quam, faucibus a lacinia a, bibendum vitae quam. Suspen disse et metus et orci rutrum dictum eu eu nibh. Suspendisse blandit in diam in rhoncus. Nam volutpat hendrerit enim, sed aliquet quam gravida at.",
  },
  {
    id: 4,
    title: "Read quotes and sayings from famous people in history",
    text: "Nullam dictum sagittis nisi, eu porta sem mollis eu. Nulla faucibus sed ipsum sed sodales. Curabitur varius iaculis felis, in aliquet sem suscipit quis. Ut vulputate, magna ac bibendum elementum, nulla magna tincidunt urna.",
  },
  {
    id: 5,
    title: "Collected quotes from Albert Einstein",
    text: "Aenean vel sem ac elit commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum sollicitudin, etiam auctor mollis justo eu tincidunt. Aliquam varius varius tortor. Cras id venenatis sem. Quisque ut risus ex. Sed et tempor massa.",
  },
];

const Faq = () => {
  const [openId, setOpenId] = useState(1);

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "26px", md: "32px", lg: "40px" },
            fontWeight: 700,
            mb: { xs: "20px", lg: "32px" },
          }}
        >
          FAQ
        </Typography>

        {faqList.map((item) => (
          <Box key={item.id} sx={{ borderTop: "1px solid #4A4A4A" }}>

            <Stack
              direction="row"
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                py: { xs: "14px", lg: "18px" },
                cursor: "pointer",
              }}
            >
              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: { xs: "12px", md: "13px", lg: "14px" },
                  lineHeight: 1.6,
                }}
              >
                {item.title}
              </Typography>

              {openId === item.id ? (
                <KeyboardArrowDownIcon sx={{ color: "#9A9A9A", fontSize: "20px" }} />
              ) : (
                <ArrowForwardIosIcon sx={{ color: "#9A9A9A", fontSize: "14px" }} />
              )}
            </Stack>

            {openId === item.id && (
              <Typography
                sx={{
                  color: "#A6A6A6",
                  fontSize: { xs: "11px", md: "12px", lg: "12px" },
                  lineHeight: 1.9,
                  px: { xs: "0px", lg: "40px" },
                  pb: { xs: "16px", lg: "26px" },
                }}
              >
                {item.text}
              </Typography>
            )}
          </Box>
        ))}

        <Box sx={{ width: "100%", height: "1px", bgcolor: "#4A4A4A" }} />
      </Box>
    </Box>
  );
};

export default Faq;
