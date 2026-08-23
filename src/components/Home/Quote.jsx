import { Box, Stack, Typography } from "@mui/material";

const Quote = () => {
  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Box
          sx={{
            width: "100%",
            border: "1px solid #FCD54C",
            px: { xs: "20px", lg: "44px" },
            py: { xs: "24px", lg: "44px" },
            mb: { xs: "28px", lg: "50px" },
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "14px", lg: "18px" },
              lineHeight: 1.8,
            }}
          >
            “Don’t limit yourself. Many people limit themselves to what they think they can do. You can go as far as
            your mind lets you. What you believe, remember, you can achieve.”{" "}
            <Box component="span" sx={{ color: "#FCD54C" }}>
              — Mary Kay Ash
            </Box>
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: { xs: "24px", lg: "30px" },
          }}
        >
          <Stack>
            <Box
              component="img"
              src="https://picsum.photos/seed/dubaiquote1/800/500"
              alt="Interior"
              sx={{
                width: "100%",
                height: { xs: "180px", lg: "300px" },
                objectFit: "cover",
                display: "block",
                mb: { xs: "16px", lg: "28px" },
              }}
            />

            <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9 }}>
              Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet
              commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit
              amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec
              pretium ligula purus nec tellus. Aenean a scelerisque nisl. Nullam pretium fermentum nunc, feugiat
              placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur
              pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan
              pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl
              pharetra consequat. Nunc in venenatis orci.
            </Typography>
          </Stack>

          <Stack>
            <Box
              component="img"
              src="https://picsum.photos/seed/dubaiquote2/800/500"
              alt="Building"
              sx={{
                width: "100%",
                height: { xs: "180px", lg: "300px" },
                objectFit: "cover",
                display: "block",
                mb: { xs: "16px", lg: "28px" },
              }}
            />

            <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9 }}>
              Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante, eu tincidunt
              orci feugiat vel. Curabitur eget lectus lectus. Pellentesque malesuada, felis at accumsan interdum, nisl
              mi fermentum est, eu suscipit dui lorem a dui. Aliquam rhoncus risus in leo vestibulum efficitur.
              Suspendisse tortor quam, faucibus a lacinia a, bibendum vitae quam. Suspendisse et metus et orci rutrum
              dictum eu eu nibh. Suspendisse blandit in diam in rhoncus. Nam volutpat hendrerit enim, sed aliquet quam
              gravida at. Nullam dictum sagittis nisi, eu porta sem mollis eu. Nulla faucibus sed ipsum sed sodales.
              Curabitur varius iaculis felis, in aliquet sem suscipit quis. Ut vulputate, magna ac bibendum elementum,
              nulla magna tincidunt urna, a venenatis dolor arcu sed leo.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default Quote;
