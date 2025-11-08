import React, { memo } from "react";
import { useSelector } from "react-redux";

import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import {
  selectGroups,
  selectGroupsLoading,
  selectGroupsError,
} from "src/features/groups/selectors";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";
import { Row, Col } from "react-bootstrap";

export const GroupListPage = memo(() => {
  const groups = useSelector(selectGroups);
  const loading = useSelector(selectGroupsLoading);
  const error = useSelector(selectGroupsError);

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
