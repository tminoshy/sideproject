import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

import "./styles.css";

/**
 * TopBar - thanh tiêu đề. Gõ nhanh nhất, ăn điểm bố cục.
 */
function TopBar() {
  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit">
          Photo Sharing App
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
