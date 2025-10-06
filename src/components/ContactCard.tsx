import React, { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "src/store/hooks";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import { selectFavoriteIds } from "src/features/favorites/selectors";
import { ContactDto } from "src/types/dto/ContactDto";
import { favoritesToggle } from "src/features/favorites/actions";

interface ContactCardProps {
  contact: ContactDto;
  withLink?: boolean;
}

export const ContactCard = memo<ContactCardProps>(({ contact, withLink }) => {
  const { photo, id, name, phone, birthday, address } = contact;

  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const isFav = favoriteIds.includes(id);

  const toggleFav = () => dispatch(favoritesToggle(id));

  return (
    <Card>
      <CardHeader
        title={
          withLink ? (
            <Link
              component={RouterLink}
              to={`/contact/${id}`}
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
        action={
          <Tooltip title={isFav ? "Убрать из избранного" : "В избранное"}>
            <IconButton
              aria-label="toggle favorite"
              onClick={toggleFav}
              aria-pressed={isFav}
            >
              {isFav ? <StarIcon /> : <StarBorderIcon />}
            </IconButton>
          </Tooltip>
        }
        sx={{ pb: 0.5 }}
      />

      <CardMedia
        component="img"
        image={photo}
        alt={name}
        sx={{ height: 240, objectFit: "cover" }}
      />

      <CardContent sx={{ pt: 1.5 }}>
        <List dense disablePadding>
          <ListItem disableGutters sx={{ py: 0.5 }}>
            <Link href={`tel:${phone}`} target="_blank" underline="hover">
              {phone}
            </Link>
          </ListItem>
          <ListItem disableGutters sx={{ py: 0.5 }}>
            <Typography variant="body2" color="text.secondary">
              {birthday}
            </Typography>
          </ListItem>
          <ListItem disableGutters sx={{ py: 0.5 }}>
            <Typography variant="body2" color="text.secondary">
              {address}
            </Typography>
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );
});
