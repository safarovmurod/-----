import { useState } from "react";
import { Box, Stack } from "@mui/material";
import ReviewCard from "./ReviewCard";
import { reviewList } from "../../data/api";

const perPage = 2;

const Reviews = () => {
  const [page, setPage] = useState(1);

  const pageCount = Math.ceil(reviewList.length / perPage);
  const start = (page - 1) * perPage;
  const shown = reviewList.slice(start, start + perPage);

  const prevItem = reviewList[start - 1];
  const nextItem = reviewList[start + perPage];

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", pb: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", overflow: "hidden", px: { xs: "16px", lg: "0px" } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.4fr 1fr 1fr 0.4fr" },
            gap: { xs: "16px", lg: "24px" },
            width: "100%",
            maxWidth: { xs: "100%", lg: "1600px" },
            mx: "auto",
          }}
        >
          <Box sx={{ display: { xs: "none", lg: "block" }, opacity: 0.25 }}>
            {prevItem && <ReviewCard item={prevItem} />}
          </Box>

          {shown.map((item) => (
            <ReviewCard key={item.id} item={item} />
          ))}

          <Box sx={{ display: { xs: "none", lg: "block" }, opacity: 0.25 }}>
            {nextItem && <ReviewCard item={nextItem} />}
          </Box>
        </Box>
      </Box>

      <Stack direction="row" sx={{ justifyContent: "center", gap: "8px", mt: { xs: "24px", lg: "36px" } }}>
        {Array.from({ length: pageCount }).map((item, index) => (
          <Box
            key={index}
            onClick={() => setPage(index + 1)}
            sx={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              bgcolor: page === index + 1 ? "#FCD54C" : "#5A5A5A",
              cursor: "pointer",
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default Reviews;
