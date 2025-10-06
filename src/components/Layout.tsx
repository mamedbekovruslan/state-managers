import React from "react";
import { Outlet, useLocation } from "react-router-dom";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

import { MainMenu } from "./MainMenu";
import { Breadcrumbs } from "src/components/Breadcrumbs";

export const Layout: React.FC = () => {
  const location = useLocation();
  const pathNames = location.pathname.split("/").filter(Boolean);

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Grid
        container
        spacing={2}
        sx={{ display: "flex", flexDirection: "column" }}
      >
        <Grid>
          <MainMenu />
        </Grid>

        <Grid>
          <Breadcrumbs pathNames={pathNames} />
        </Grid>

        <Grid>
          <Outlet />
        </Grid>

        <Grid>
          <Box component="footer" sx={{ minHeight: 24 }} />
        </Grid>
      </Grid>
    </Container>
  );
};
