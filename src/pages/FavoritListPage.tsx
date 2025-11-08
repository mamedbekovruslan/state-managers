import React, { memo } from "react";
import { useSelector } from "react-redux";

import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

import { ContactCard } from "src/components/ContactCard";
import { selectFavoriteContacts } from "src/features/favorites/selectors";
import {
  selectContactsLoading,
  selectContactsError,
} from "src/features/contacts/selectors";
import { Row, Col } from "react-bootstrap";

export const FavoritListPage = memo(() => {
  const contacts = useSelector(selectFavoriteContacts);
  const loading = useSelector(selectContactsLoading);
  const error = useSelector(selectContactsError);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="50vh"
        mt={4}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">Ошибка загрузки контактов: {error}</Alert>;
  }

  if (contacts.length === 0) {
    return <Alert severity="info">В избранном пока пусто.</Alert>;
  }

  return (
    <Row xxl={4} className="g-4">
      {contacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  );
});
