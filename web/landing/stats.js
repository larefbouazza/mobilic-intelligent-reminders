import React from "react";
import { TokrizeHeader } from "../common/Header";
import { usePageTitle } from "../common/UsePageTitle";
import { Main } from "../common/semantics/Main";

export default function Stats() {
  usePageTitle("Statistiques - Tokrize Temps Pro");

  return (
    <>
      <TokrizeHeader />
      <Main maxWidth="md" className="fr-container fr-py-8w">
        <h1>Statistiques</h1>
        <p>
          Les indicateurs de Tokrize Temps Pro sont accessibles aux personnes
          autorisées depuis leur espace de gestion. Aucune donnée de suivi
          publique n'est embarquée dans cette page.
        </p>
      </Main>
    </>
  );
}
