import React, { memo } from "react";
import { Col, Row } from "react-bootstrap";
import { useSelector } from "react-redux";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import { selectGroups } from "src/features/groups/selectors";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const GroupListPage = memo(() => {
  const groups = useSelector(selectGroups);

  return (
    <Row xxl={4}>
      {groups.map((group: GroupContactsDto) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} withLink />
        </Col>
      ))}
    </Row>
  );
});
