import React from "react";
import { Box, Chip, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { usePanelStyles } from "./Company";
import { useAdminStore } from "../store/store";

const useStyles = makeStyles(theme => ({
  title: { ...theme.typography.h4, fontSize: "1.375rem" },
  empty: { color: theme.palette.text.secondary, padding: theme.spacing(2) }
}));

function statusColor(status) {
  if (status === "responded" || status === "cancelled") return "success";
  if (status === "delivery_unavailable") return "default";
  if (status === "sent") return "warning";
  return "error";
}
export default function PreventiveAlerts() {
  const classes = usePanelStyles();
  const localClasses = useStyles();
  const adminStore = useAdminStore();
  const alerts = adminStore.preventiveAlerts || [];

  return (
    <Box p={3}>
      <div className={classes.title}>
        <h2 className={localClasses.title}>Alertes préventives</h2>
      </div>
      <hr />
      {alerts.length === 0 ? (
        <p className={localClasses.empty}>
          Aucun événement de rappel expérimental pour cette entreprise.
        </p>
      ) : (
        <Table size="small" aria-label="Alertes préventives">
          <TableHead>
            <TableRow>
              <TableCell>Salarié</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>État</TableCell>
              <TableCell>Échéance</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {alerts.map(alert => (
              <TableRow key={alert.id}>
                <TableCell>{alert.userId}</TableCell>
                <TableCell>{alert.kind}</TableCell>
                <TableCell>
                  <Chip size="small" label={alert.status} color={statusColor(alert.status)} />
                </TableCell>
                <TableCell>{alert.scheduledFor || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Box>
  );
}
