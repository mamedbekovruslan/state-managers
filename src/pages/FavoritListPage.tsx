import React, { memo } from "react";
import { observer } from "mobx-react-lite";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

import { ContactCard } from "src/components/ContactCard";
import { Row, Col } from "react-bootstrap";
import { useStore } from "src/store";

export const FavoritListPage = observer(() => {
  const { favoritesStore, contactsStore } = useStore();
  const contacts = favoritesStore.favoriteContacts;
  const { loading, error } = contactsStore;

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
