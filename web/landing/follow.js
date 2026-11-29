import React from "react";
import { useModals } from "common/utils/modals";
import { Follow as DSFollow } from "@codegouvfr/react-dsfr/Follow";

export function Follow() {
  const modals = useModals();
  return (
    <DSFollow
      newsletter={{
        buttonProps: {
          onClick: () => modals.open("newsletterSubscription")
        }
      }}
      social={{
        buttons: []
      }}
    />
  );
}
