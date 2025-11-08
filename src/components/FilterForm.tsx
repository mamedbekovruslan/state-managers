import React, { memo } from "react";
import { Formik, FormikConfig } from "formik";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";

import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export interface FilterFormValues {
  name: string;
  groupId: string;
}

interface FilterFormProps extends FormikConfig<Partial<FilterFormValues>> {
  groupContactsList: GroupContactsDto[];
}

export const FilterForm = memo<FilterFormProps>(
  ({ onSubmit, initialValues = {}, groupContactsList }) => {
    return (
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ handleChange, handleSubmit, values }) => (
          <Box
            component="form"
            onSubmit={handleSubmit}
            // авто-сабмит при любом изменении (как было в bootstrap-версии)
            onChange={handleSubmit}
          >
            <Grid container spacing={2}>
              <Grid>
                <TextField
                  id="name"
                  name="name"
                  label="Name"
                  placeholder="name"
                  value={values.name ?? ""}
                  onChange={handleChange}
                  size="small"
                  fullWidth
                  variant="standard"
                />
              </Grid>

              <Grid sx={{ width: "300px" }}>
                <FormControl fullWidth>
                  <InputLabel id="groupId-label">Поиск по группе</InputLabel>
                  <Select
                    labelId="groupId-label"
                    id="groupId"
                    name="groupId"
                    variant="standard"
                    label="Поиск по группе"
                    value={values.groupId ?? ""}
                    size="small"
                    onChange={handleChange}
                  >
                    <MenuItem value="">
                      <em>Все группы</em>
                    </MenuItem>
                    {groupContactsList.map((group) => (
                      <MenuItem key={group.id} value={group.id}>
                        {group.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid sx={{ display: "flex" }}>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    ml: { xs: 0, md: "auto" },
                    width: { xs: "100%", md: "auto" },
                  }}
                >
                  Применить
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
      </Formik>
    );
  }
);
