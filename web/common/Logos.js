import React from "react";
import Box from "@mui/material/Box";
import { LinkButton } from "./LinkButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useStoreSyncedWithLocalStorage } from "common/store/store";
import { getFallbackRoute } from "./routes";
import TokrizeLogo from "common/assets/images/tokrize-logo.svg";

export function Logos({ leaveSpaceForMenu = true, isMobile = false }) {
  const store = useStoreSyncedWithLocalStorage();
  const shouldDisplayBothLogosAndMenu = useMediaQuery("(min-width:350px)");
  const shouldDisplayBothLogosWithoutMenu = useMediaQuery("(min-width:300px)");
  return (
    <Box className="flex-row-flex-start">
      {(leaveSpaceForMenu
        ? shouldDisplayBothLogosAndMenu
        : shouldDisplayBothLogosWithoutMenu) && (
        <Box mr={isMobile ? 4 : 2} aria-hidden="true" />
      )}
      <LinkButton
        to={getFallbackRoute({
          userInfo: store.userInfo(),
          controllerInfo: store.controllerInfo(),
          companies: store.companies()
        })}
      >
        <img
          alt="Tokrize Temps Pro"
          height={isMobile ? 48 : 54}
          width={isMobile ? 160 : 180}
          src={TokrizeLogo}
        />
      </LinkButton>
    </Box>
  );
}
