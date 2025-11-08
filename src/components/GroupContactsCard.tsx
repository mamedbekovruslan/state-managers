import React, { memo } from "react";
import { Link as RouterLink } from "react-router-dom";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

interface GroupContactsCardProps {
  groupContacts: GroupContactsDto;
  withLink?: boolean;
}

export const GroupContactsCard = memo<GroupContactsCardProps>(
  ({
    groupContacts: { id, name, description, photo, contactIds },
    withLink,
  }) => {
    return (
      <Card style={{ height: "100%" }}>
        <CardHeader
          title={
            withLink ? (
              <Link
                component={RouterLink}
                to={`/groups/${id}`}
                underline="hover"
                color="inherit"
                sx={{ fontSize: 18, fontWeight: 600 }}
              >
                {name}
              </Link>
            ) : (
              <Typography variant="h6" component="div">
                {name}
              </Typography>
            )
          }
          sx={{ pb: 0.5 }}
        />

        <CardMedia
          component="img"
          image={photo}
          alt={name}
          sx={{ height: 220, objectFit: "cover" }}
        />

        <CardContent sx={{ pt: 1.5 }}>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </CardContent>

        <CardActions sx={{ pt: 0, justifyContent: "space-between" }}>
          <Typography variant="caption" color="text.secondary">
            Contacts: {contactIds.length}
          </Typography>
        </CardActions>
      </Card>
    );
  }
);
