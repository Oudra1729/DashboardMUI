import * as React from "react";
import { Typography } from "@mui/material";
import ClientCard from "../components/ClientCard";

export default function Clients() {
  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Clients
      </Typography>
      <ClientCard name="Brahim Oudra" email="brahimbra122356@gmail.com" />
      <ClientCard name="Sara Ali" email="sara@example.com" />
    </div>
  );
}
