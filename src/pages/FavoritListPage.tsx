import React, { memo } from "react";
import { Col, Row } from "react-bootstrap";
import { useSelector } from "react-redux";

import { ContactCard } from "src/components/ContactCard";
import { selectFavoriteContacts } from "src/features/favorites/selectors";

export const FavoritListPage = memo(() => {
  const contacts = useSelector(selectFavoriteContacts);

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
