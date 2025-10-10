import React, { memo } from "react";
import { observer } from "mobx-react-lite";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";
import { Row, Col } from "react-bootstrap";
import { useStore } from "src/store";

export const GroupListPage = observer(() => {
  const { groupsStore } = useStore();
  const { list: groups, loading, error } = groupsStore;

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
    return <Alert severity="error">Ошибка загрузки групп: {error}</Alert>;
  }

  return (
    <Row xxl={4}>
      {groups.map((group: GroupContactsDto) => (
        <Col key={group.id} style={{ marginBottom: "25px" }}>
          <GroupContactsCard groupContacts={group} withLink />
        </Col>
      ))}
    </Row>
  );
});
