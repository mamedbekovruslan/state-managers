import React, { memo } from "react";
import { Link as RouterLink } from "react-router-dom";

import Stack from "@mui/material/Stack";
import MUIBreadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HomeIcon from "@mui/icons-material/Home";

interface BreadcrumbsProps {
  pathNames: string[];
}

export const Breadcrumbs = memo<BreadcrumbsProps>(({ pathNames }) => {
  return (
    <Stack mb={4}>
      <MUIBreadcrumbs
        aria-label="breadcrumb"
        separator={<NavigateNextIcon fontSize="small" />}
      >
        <Link
          component={RouterLink}
          to="/"
          underline="hover"
          color="inherit"
          sx={{ display: "inline-flex", alignItems: "center" }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Home
        </Link>

        {pathNames.map((name, index) => {
          const routeTo = `/${pathNames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathNames.length - 1;

          return isLast ? (
            <Typography key={routeTo} color="text.primary">
              {name}
            </Typography>
          ) : (
            <Link
              key={routeTo}
              component={RouterLink}
              to={routeTo}
              underline="hover"
              color="inherit"
            >
              {name}
            </Link>
          );
        })}
      </MUIBreadcrumbs>
    </Stack>
  );
});
