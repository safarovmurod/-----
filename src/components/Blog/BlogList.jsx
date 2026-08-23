import { useState } from "react";
import { NavLink } from "react-router";
import { Box, Stack, Typography, TextField, Pagination, IconButton, Button, Dialog } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import { blogList } from "../../data/api";

const perPage = 12;

const emptyForm = { img: "", name: "", text: "" };

const inputSx = {
  width: "100%",
  bgcolor: "#272727",
  mb: "16px",
  "& .MuiOutlinedInput-root": { borderRadius: "0px" },
  "& fieldset": { border: "1px solid #4A4A4A" },
  "& input, & textarea": { fontSize: "13px", color: "#FFFFFF" },
};

const yellowBtnSx = {
  bgcolor: "#FCD54C",
  color: "#272727",
  px: "20px",
  py: "10px",
  fontSize: "14px",
  fontWeight: 700,
  borderRadius: "0px",
  textTransform: "none",
  whiteSpace: "nowrap",
  "&:hover": { bgcolor: "#FCD54C" },
};

const BlogList = () => {
  const [list, setList] = useState(blogList);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const handleDelete = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    if (!form.name || !form.text) return;

    const newItem = {
      id: Date.now(),
      img: form.img || "https://picsum.photos/seed/new/600/500",
      name: form.name,
      text: form.text,
    };

    setList([newItem, ...list]);
    setForm(emptyForm);
    setOpenForm(false);
  };

  const filtered = list.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const shown = filtered.slice(start, start + perPage);

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, py: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Stack
          direction={{ xs: "column", md: "row" }}
          sx={{
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: "16px",
            mb: { xs: "26px", lg: "44px" },
          }}
        >
          <Typography sx={{ color: "#FFFFFF", fontSize: { xs: "26px", lg: "40px" }, fontWeight: 700 }}>
            Blog
          </Typography>

          <Stack direction={{ xs: "column", md: "row" }} sx={{ gap: "12px", width: { xs: "100%", md: "auto" } }}>
            <TextField
              placeholder="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              sx={{
                width: { xs: "100%", md: "260px" },
                bgcolor: "#1E1E1E",
                "& .MuiOutlinedInput-root": { borderRadius: "0px", height: "44px" },
                "& fieldset": { border: "1px solid #4A4A4A" },
                "& input": { fontSize: "13px", color: "#FFFFFF" },
              }}
            />

            <Button onClick={() => setOpenForm(true)} sx={yellowBtnSx}>Add new</Button>
          </Stack>
        </Stack>

        {filtered.length === 0 && (
          <Typography sx={{ color: "#A6A6A6", fontSize: "14px" }}>Ҳеҷ чиз ёфт нашуд</Typography>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr", lg: "repeat(3, 1fr)" },
            gap: { xs: "16px", lg: "24px" },
          }}
        >
          {shown.map((item) => (
            <Stack key={item.id} sx={{ bgcolor: "#1E1E1E" }}>
              <Box
                component="img"
                src={item.img}
                alt={item.name}
                sx={{ width: "100%", height: { xs: "200px", lg: "220px" }, objectFit: "cover", display: "block" }}
              />

              <Stack sx={{ flex: 1, px: "20px", py: "20px" }}>
                <Typography sx={{ color: "#FFFFFF", fontSize: "15px", fontWeight: 700, mb: "12px" }}>
                  {item.name}
                </Typography>

                <Typography sx={{ flex: 1, color: "#A6A6A6", fontSize: "12px", lineHeight: 1.9, mb: "18px" }}>
                  {item.text}
                </Typography>

                <Stack direction="row" sx={{ alignItems: "center", gap: "6px" }}>
                  <IconButton component={NavLink} to={`/blog/${item.id}`} sx={{ color: "#FCD54C", p: "6px" }}>
                    <InfoOutlinedIcon sx={{ fontSize: "20px" }} />
                  </IconButton>

                  <IconButton onClick={() => handleDelete(item.id)} sx={{ color: "#FF6B6B", p: "6px" }}>
                    <DeleteIcon sx={{ fontSize: "20px" }} />
                  </IconButton>
                </Stack>
              </Stack>
            </Stack>
          ))}
        </Box>

        {pageCount > 1 && (
          <Stack sx={{ alignItems: "center", mt: { xs: "28px", lg: "44px" } }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(event, value) => setPage(value)}
              sx={{
                "& .MuiPaginationItem-root": { color: "#FFFFFF", fontSize: "13px", borderRadius: "0px" },
                "& .Mui-selected": { bgcolor: "#FCD54C", color: "#272727" },
              }}
            />
          </Stack>
        )}
      </Box>

      <Dialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        sx={{
          "& .MuiPaper-root": {
            width: "100%",
            maxWidth: "460px",
            bgcolor: "#1E1E1E",
            borderRadius: "0px",
            px: "24px",
            py: "24px",
            m: "16px",
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: "24px" }}>
          <Typography sx={{ color: "#FFFFFF", fontSize: "18px", fontWeight: 700 }}>
            Add new post
          </Typography>

          <IconButton onClick={() => setOpenForm(false)} sx={{ color: "#FFFFFF" }}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <TextField
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          sx={inputSx}
        />

        <TextField
          placeholder="Image link"
          value={form.img}
          onChange={(e) => setForm({ ...form, img: e.target.value })}
          sx={inputSx}
        />

        <TextField
          placeholder="Text"
          multiline
          rows={5}
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
          sx={inputSx}
        />

        <Button onClick={handleSave} sx={yellowBtnSx}>Save</Button>
      </Dialog>
    </Box>
  );
};

export default BlogList;
