import React from "react";
import { Box, Container, Grid, Paper, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { TokrizeHeader } from "../../common/Header";
import { Footer } from "../footer";
import { Main } from "../../common/semantics/Main";
import { usePageTitle } from "../../common/UsePageTitle";

export function TokrizeGuide({ title, steps }) {
  usePageTitle(title + " - Tokrize");
  return (
    <>
      <TokrizeHeader />
      <Main maxWidth={false}>
        <Container maxWidth="md" sx={{ py: 4 }}>
          <Link to="/resources/home">Documentation</Link>
          <Typography variant="h4" component="h1" sx={{ my: 3 }}>{title}</Typography>
          <Grid container spacing={2}>
            {steps.map(({ icon: Icon, title: heading, text }) => (
              <Grid item xs={12} key={heading}>
                <Paper variant="outlined" sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                    <Icon color="primary" aria-hidden="true" />
                    <Typography variant="h6" component="h2">{heading}</Typography>
                  </Box>
                  <Typography>{text}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Main>
      <Footer />
    </>
  );
}
