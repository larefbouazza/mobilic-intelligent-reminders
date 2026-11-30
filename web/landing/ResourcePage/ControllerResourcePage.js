import React from "react";
import { TokrizeGuide } from "./TokrizeGuide";
import QrCodeScannerOutlined from "@mui/icons-material/QrCodeScannerOutlined";
import FactCheckOutlined from "@mui/icons-material/FactCheckOutlined";
export function ControllerResourcePage() {
  return <TokrizeGuide title="Consulter les relevés" steps={[
    { icon: QrCodeScannerOutlined, title: "Accéder au relevé", text: "Utilisez le lien ou le QR code présenté par le salarié. Consultez uniquement les informations auxquelles cet accès vous autorise." },
    { icon: FactCheckOutlined, title: "Vérifier les heures", text: "Consultez les activités, les pauses et les dates du relevé. Tokrize est un service indépendant : l’accès à un relevé ne constitue pas une validation par l’administration." }
  ]} />;
}
