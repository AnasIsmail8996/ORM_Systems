// src/components/layout/SearchBar.tsx
"use client";

import { useState, useEffect } from "react";
import { TextField, List, ListItemButton, ListItemText, Paper, CircularProgress, Box } from "@mui/material";
import { useDebounce } from "@/hooks/useDebounce";
import { getProductBySearch } from "@/services/api";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    async function fetchResults() {
      setLoading(true);
      try {
        const res = await getProductBySearch(debouncedQuery);
        setResults(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, [debouncedQuery]);

  return (
    <Box sx={{ position: "relative", width: 250, ml: 2 }}>
      <TextField
        fullWidth
        size="small"
        variant="filled"

        placeholder="Search Products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{
          backgroundColor: "teal",
          input: { color: "#fff" },
          fieldset: { borderColor: "#fff" },
          "&:hover fieldset": { borderColor: "#fff" },
          "&.Mui-focused fieldset": { borderColor: "#fff" },
          "& .MuiOutlinedInput-root": {
            backgroundColor: "transparent",
          },
        }}
      />

      {loading && (
        <CircularProgress size={20} sx={{ position: "absolute", top: 10, right: 10 }} />
      )}

      {results.length > 0 && (
        <Paper sx={{ position: "absolute", top: 40, width: "100%", zIndex: 10, maxHeight: 250, overflowY: "auto" }}>
          <List>
            {results.map((product) => (
              <ListItemButton key={product.id} component="a" href={`/product/${product.id}`}>
                <ListItemText primary={product.title} />
              </ListItemButton>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
}