import React from "react";
import { TokrizeGuide } from "./TokrizeGuide";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import NotificationsActiveOutlined from "@mui/icons-material/NotificationsActiveOutlined";
import TableChartOutlined from "@mui/icons-material/TableChartOutlined";
export function AdminResourcePage() {
  return <TokrizeGuide title="Guide gestionnaire" steps={[
    { icon: GroupsOutlined, title: "Mon équipe", text: "Connectez-vous avec votre compte gestionnaire. Retrouvez les salariés rattachés à votre entreprise." },
    { icon: NotificationsActiveOutlined, title: "Les rappels", text: "Configurez les rappels de votre entreprise. Dans Alertes préventives, consultez le nom du salarié et l’étape non confirmée." },
    { icon: TableChartOutlined, title: "Les heures", text: "Consultez les missions, les heures et les pauses. Vérifiez les informations avec le salarié avant toute correction." }
  ]} />;
}
