import { useState } from "react";
import { Box, Stack, Typography, TextField, Button } from "@mui/material";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const inputSx = {
  width: "100%",
  bgcolor: "#272727",
  "& .MuiOutlinedInput-root": { borderRadius: "0px" },
  "& fieldset": { border: "1px solid #4A4A4A" },
  "& input, & textarea": { fontSize: "13px", color: "#FFFFFF" },
};

const BeInTouch = () => {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setError("Name, Email ва Message-ро пур кунед");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "#272727", px: { xs: "16px", lg: "24px" }, pb: { xs: "40px", lg: "70px" } }}>
      <Box sx={{ width: "100%", maxWidth: "1280px", mx: "auto" }}>

        <Typography
          sx={{
            color: "#FCD54C",
            fontSize: { xs: "18px", lg: "22px" },
            fontWeight: 700,
            lineHeight: 1.3,
            mb: { xs: "24px", lg: "34px" },
          }}
        >
          Be in touch
          <br />
          <Box component="span" sx={{ color: "#FFFFFF" }}>
            with us
          </Box>
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: { xs: "14px", lg: "20px" },
            mb: { xs: "14px", lg: "20px" },
          }}
        >
          <TextField
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            sx={inputSx}
          />

          <TextField
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={inputSx}
          />

          <TextField
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            sx={inputSx}
          />
        </Box>

        <TextField
          placeholder="Message *"
          multiline
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          sx={{ ...inputSx, mb: { xs: "16px", lg: "22px" } }}
        />

        {error && (
          <Typography sx={{ color: "#FF6B6B", fontSize: "13px", mb: "12px" }}>{error}</Typography>
        )}

        {sent && (
          <Typography sx={{ color: "#4CD964", fontSize: "13px", mb: "12px" }}>
            Паём фиристода шуд
          </Typography>
        )}

        <Button
          onClick={handleSubmit}
          sx={{
            bgcolor: "#FCD54C",
            color: "#272727",
            px: "28px",
            py: "10px",
            fontSize: "12px",
            fontWeight: 700,
            borderRadius: "0px",
            textTransform: "none",
            whiteSpace: "nowrap",
            "&:hover": { bgcolor: "#FCD54C" },
          }}
        >
          SUBMIT
        </Button>
      </Box>
    </Box>
  );
};

export default BeInTouch;
