import React from "react";
import { TokrizeGuide } from "./TokrizeGuide";
import PlayCircleOutline from "@mui/icons-material/PlayCircleOutline";
import FreeBreakfastOutlined from "@mui/icons-material/FreeBreakfastOutlined";
import StopCircleOutlined from "@mui/icons-material/StopCircleOutlined";
export function DriverResourcePage() {
  return <TokrizeGuide title="Guide salarié" steps={[
    { icon: PlayCircleOutline, title: "Commencer", text: "Connectez-vous avec votre compte salarié. Choisissez votre entreprise et démarrez votre mission au début réel du travail." },
    { icon: FreeBreakfastOutlined, title: "Faire une pause", text: "Enregistrez votre pause, puis reprenez l’activité à votre retour. Un rappel ne modifie pas vos heures à votre place." },
    { icon: StopCircleOutlined, title: "Terminer", text: "Terminez votre mission à la fin du travail et vérifiez les heures enregistrées. Répondez aux rappels uniquement lorsque vous êtes à l’arrêt." }
  ]} />;
}
