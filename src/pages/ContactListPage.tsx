import React, { memo, useEffect, useState } from "react";
import { observer } from "mobx-react-lite";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";

import { ContactDto } from "src/types/dto/ContactDto";
import { Row, Col } from "react-bootstrap";
import { useStore } from "src/store";

export const ContactListPage = observer(() => {
  const { contactsStore, groupsStore } = useStore();
  const { list: contacts, loading, error } = contactsStore;
  const groups = groupsStore.list;

  const [filtered, setFiltered] = useState<ContactDto[]>(contacts);

  useEffect(() => {
    setFiltered(contacts);
  }, [contacts]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    let list = contacts;

    const name = fv.name?.trim();
    if (name && name.length > 0) {
      const needle = name.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(needle));
    }

    if (fv.groupId) {
      const g = groups.find((g) => g.id === fv.groupId);
      if (g) list = list.filter((c) => g.contactIds.includes(c.id));
    }

    setFiltered(list);
  };

  if (error) {
    return <Alert severity="error">Ошибка загрузки контактов: {error}</Alert>;
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups}
          initialValues={{}}
          onSubmit={onSubmit}
        />
      </Col>
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="50vh"
          mt={4}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Col>
          <Row xxl={4} className="g-4">
            {filtered.map((contact) => (
              <Col key={contact.id}>
                <ContactCard contact={contact} withLink />
              </Col>
            ))}
          </Row>
        </Col>
      )}
    </Row>
  );
});
