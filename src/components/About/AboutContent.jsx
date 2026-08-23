import { Box, Stack, Typography } from "@mui/material";
import contentImg from "../../assets/1110x628.png";

const AboutContent = () => {
  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "30px", lg: "60px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1110px", mx: "auto" }}>

        <Typography sx={{ color: "#8A8A8A", fontSize: { xs: "11px", lg: "12px" }, mb: { xs: "20px", lg: "30px" } }}>
          Main / Services / Rent / Furnished apartments in Dubai
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, mb: { xs: "10px", lg: "14px" } }}>
          Source:{" "}
          <Box component="span" sx={{ color: "#FCD54C" }}>
            Buying property in Dubai
          </Box>
        </Typography>

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "20px", md: "26px", lg: "32px" },
            fontWeight: 700,
            lineHeight: 1.3,
            mb: { xs: "18px", lg: "26px" },
          }}
        >
          Real estate investment in Dubai, UAE
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: "18px" }}>
          Real estate has long been the safest way to keep money, and Dubai is one of the few cities where the market
          keeps growing year after year. People come here for the sea and the sun, and they stay because the rules are
          clear and the papers are done fast. The city does not stand still, and every new district raises the price
          of the old ones.
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: { xs: "24px", lg: "40px" } }}>
          One thing we tell every buyer is simple: do not look only at the price today, look at what will stand next
          to your window in three years. A quiet street can become a busy one, and an empty field can become a park or
          a shopping centre. We check the plans of the city before we let anyone sign a paper.
        </Typography>

        <Box
          component="img"
          src={contentImg}
          alt="Dubai"
          sx={{
            width: "100%",
            height: { xs: "180px", md: "320px", lg: "440px" },
            objectFit: "cover",
            display: "block",
            mb: { xs: "24px", lg: "44px" },
          }}
        />

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "17px", md: "20px", lg: "24px" },
            fontWeight: 700,
            mb: { xs: "16px", lg: "24px" },
          }}
        >
          Methods for Everyone
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: "18px" }}>
          Something along the way to a lot of ways is not the same as a plan. Some people buy one apartment and rent
          it out for years, others buy a floor and sell it in parts, and a few work only with new buildings before
          they are finished. Each way has its own risk and its own patience, and none of them is better than the rest.
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: { xs: "26px", lg: "44px" } }}>
          The most we can tell you is to look at your own money and at your own time. If you need the money back next
          year, do not put it into a building that will be ready in three. If you can wait, waiting is usually the
          part that pays the most.
        </Typography>

        <Stack
          direction={{ xs: "column", md: "row" }}
          sx={{
            alignItems: "flex-start",
            gap: { xs: "14px", lg: "26px" },
            border: "1px solid #FCD54C",
            px: { xs: "20px", lg: "36px" },
            py: { xs: "24px", lg: "34px" },
          }}
        >
          <Typography sx={{ color: "#FCD54C", fontSize: { xs: "40px", lg: "54px" }, fontWeight: 700, lineHeight: 0.8 }}>
            “
          </Typography>

          <Box>
            <Typography
              sx={{ color: "#FFFFFF", fontSize: { xs: "13px", lg: "15px" }, lineHeight: 1.8, mb: { xs: "16px", lg: "22px" } }}
            >
              Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more
              time, emotional sensation of stress from our firs.
            </Typography>

            <Typography sx={{ color: "#FFFFFF", fontSize: "13px", fontWeight: 700, mb: "4px" }}>
              Paul
            </Typography>

            <Typography sx={{ color: "#8A8A8A", fontSize: "11px" }}>
              Site Author
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default AboutContent;
