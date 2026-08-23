import { Box, Stack, Typography } from "@mui/material";
import groupImg from "../../assets/Group 141.png";

const AboutChallenge = () => {
  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, pb: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1110px", mx: "auto" }}>

        <Box
          component="img"
          src={groupImg}
          alt="Dubai"
          sx={{
            width: "100%",
            objectFit: "contain",
            display: "block",
            mb: { xs: "30px", lg: "56px" },
          }}
        />

        <Stack
          direction="row"
          sx={{
            alignItems: "flex-start",
            justifyContent: { xs: "space-between", lg: "flex-start" },
            gap: { xs: "10px", lg: "70px" },
            mb: { xs: "30px", lg: "50px" },
          }}
        >
          <Stack direction="row" sx={{ alignItems: "flex-start", gap: { xs: "6px", lg: "12px" } }}>
            <Typography sx={{ color: "#FCD54C", fontSize: { xs: "26px", lg: "34px" }, fontWeight: 700, lineHeight: 1 }}>
              20
            </Typography>
            <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "9px", lg: "11px" }, lineHeight: 1.5 }}>
              YEARS
              <br />
              WORKING
            </Typography>
          </Stack>

          <Stack direction="row" sx={{ alignItems: "flex-start", gap: { xs: "6px", lg: "12px" } }}>
            <Typography sx={{ color: "#FCD54C", fontSize: { xs: "26px", lg: "34px" }, fontWeight: 700, lineHeight: 1 }}>
              7
            </Typography>
            <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "9px", lg: "11px" }, lineHeight: 1.5 }}>
              TALENTED
              <br />
              MANAGERS
            </Typography>
          </Stack>

          <Stack direction="row" sx={{ alignItems: "flex-start", gap: { xs: "6px", lg: "12px" } }}>
            <Typography sx={{ color: "#FCD54C", fontSize: { xs: "26px", lg: "34px" }, fontWeight: 700, lineHeight: 1 }}>
              100
              <Box component="span" sx={{ fontSize: { xs: "14px", lg: "18px" } }}>
                +
              </Box>
            </Typography>
            <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "9px", lg: "11px" }, lineHeight: 1.5 }}>
              COMPLETE
              <br />
              PROJECTS
            </Typography>
          </Stack>
        </Stack>

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "17px", md: "20px", lg: "24px" },
            fontWeight: 700,
            mb: { xs: "14px", lg: "20px" },
          }}
        >
          Challenge
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: { xs: "24px", lg: "40px" } }}>
          To our team, translated into every pebble, sale, and stone. Each blade of grass, each road in the collapse
          was something to be picked up, looked at, sorted, smoked, and shaken. Every trip you meet is by far the same
          nothing, never everything, done everything, done. Once, once, only, day is my memory, I say in the past, this
          was months, I was needless.
        </Typography>

        <Typography
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "17px", md: "20px", lg: "24px" },
            fontWeight: 700,
            mb: { xs: "14px", lg: "20px" },
          }}
        >
          Everything along the way
        </Typography>

        <Typography sx={{ color: "#A6A6A6", fontSize: { xs: "12px", lg: "13px" }, lineHeight: 1.9, mb: { xs: "24px", lg: "40px" } }}>
          One touch of a red bar there to usually all we need to and that kind of stopwatch in the future. The same is
          true as we appear to a bit and blade, secured is what it is our first collection of social relation and
          activate. We use up there in the and this is essentially social potentially, similarly situations of all
          kinds, including the most common of all making mistakes.
        </Typography>

        <Box
          sx={{
            border: "1px solid #FCD54C",
            px: { xs: "18px", lg: "30px" },
            py: { xs: "22px", lg: "30px" },
          }}
        >
          <Stack component="ul" sx={{ gap: { xs: "14px", lg: "18px" }, pl: "18px", m: "0px" }}>
            <Typography component="li" sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.9 }}>
              Everything along the way to and from, translated into every pebble, sale, and stone. Each blade of grass
              and every road in the collapse was something to be picked up, looked at, sorted, smoked, and shaken.
            </Typography>

            <Typography component="li" sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.9 }}>
              Everything was interesting in the this same, nothing, never everything, done there, done that. Once,
              once, only, day is my memory, I say in the past, this was months, I was needless.
            </Typography>

            <Typography component="li" sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.9 }}>
              One touch of a red bar there is usually all we need to and that kind of stopwatch in the future. The
              same is true as we appear to a bit and blade, secured is what it is our first collection.
            </Typography>

            <Typography component="li" sx={{ color: "#A6A6A6", fontSize: { xs: "11px", lg: "12px" }, lineHeight: 1.9 }}>
              We quickly learn to fear and love a essential situations of all kinds, including the most common of all
              making mistakes.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default AboutChallenge;
