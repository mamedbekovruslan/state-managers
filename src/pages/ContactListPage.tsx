import React, { memo, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useSelector } from "react-redux";

import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";

import {
  selectContacts,
  selectContactsLoading,
  selectContactsError,
} from "src/features/contacts/selectors";
import { selectGroups } from "src/features/groups/selectors";
import { ContactDto } from "src/types/dto/ContactDto";

export const ContactListPage = memo(() => {
  const contacts = useSelector(selectContacts);
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectContactsLoading);
  const error = useSelector(selectContactsError);

  const [filtered, setFiltered] = useState<ContactDto[]>(contacts);

  useEffect(() => {
    setFiltered(contacts);
  }, [contacts]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    let list = contacts;

    // безопасная проверка name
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

  if (loading) return <div>Загрузка контактов…</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groups}
          initialValues={{}}
          onSubmit={onSubmit}
        />
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {filtered.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
