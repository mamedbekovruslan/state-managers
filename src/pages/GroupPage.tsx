import { observer } from "mobx-react-lite";
import { useParams } from "react-router-dom";
import { memo } from "react";
import { Col, Row } from "react-bootstrap";
import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { GroupContactsCard } from "src/components/GroupContactsCard";
import { useStore } from "src/store";

export const GroupPage = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const { groupsStore, contactsStore } = useStore();

  const group = groupsStore.getGroupById(groupId!);
  const list = group
    ? contactsStore.list.filter((c) => group.contactIds.includes(c.id))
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
