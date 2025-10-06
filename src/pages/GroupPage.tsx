import { useAppSelector } from "src/store/hooks";
import { useParams } from "react-router-dom";
import { selectGroups } from "src/features/groups/selectors";
import { selectContacts } from "src/features/contacts/selectors";
import { memo } from "react";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { GroupContactsCard } from "src/components/GroupContactsCard";

export const GroupPage = memo(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const groups = useAppSelector(selectGroups);
  const contacts = useAppSelector(selectContacts);
  const group = groups.find((g) => g.id === groupId);
  const list = group
    ? contacts.filter((c) => group.contactIds.includes(c.id))
    : [];
  return group ? (
    <>
      <Col xxl={12}>
        <Row xxl={3}>
          <Col className="mx-auto">
            <GroupContactsCard groupContacts={group} />
          </Col>
        </Row>
      </Col>
      <Col>
        <Row xxl={4} className="g-4">
          {list.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </>
  ) : (
    <Empty />
  );
});
