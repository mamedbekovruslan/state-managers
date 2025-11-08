import React, { memo } from "react";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";

export const Empty = memo(() => {
  return (
    <Stack>
      <Alert severity="error" variant="outlined">
        <AlertTitle>Empty</AlertTitle>
        Data not found
      </Alert>
    </Stack>
  );
});
