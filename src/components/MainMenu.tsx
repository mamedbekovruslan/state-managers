import React from "react";
import { Link as RouterLink, NavLink } from "react-router-dom";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export const MainMenu: React.FC = () => {
  return (
    <AppBar position="static" color="default" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/* Бренд/логотип */}
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            color="inherit"
            sx={{
              textDecoration: "none",
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: 0.2,
            }}
          >
            Книга контактов
          </Typography>

          {/* Пункты меню */}
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              component={NavLink}
              to="/groups"
              color="inherit"
              sx={{
                "&.active": {
                  color: "primary.main",
                  fontWeight: 700,
                },
              }}
            >
              Группы
            </Button>

            <Button
              component={NavLink}
              to="/favorit"
              color="inherit"
              sx={{
                "&.active": {
                  color: "primary.main",
                  fontWeight: 700,
                },
              }}
            >
              Избранное
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
