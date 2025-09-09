import style from "./TabGallery.module.css";
import * as React from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";
import { Link } from "react-router";
import { tabImages } from "./Constants";

export default function TabGallery() {
  const [value, setValue] = useState(0);

  return (
    <div className={style.container}>
      <div>
        <Box sx={{ width: "100%" }}>
          <Tabs
            value={value}
            onChange={(e, newValue) => setValue(newValue)}
            centered
          >
            <Tab label="номера" />
            <Tab label="территория" />
            <Tab label="пляж" />
            <Tab label="паста-бар" />
            <Tab label="Впечатления" />
          </Tabs>
        </Box>

        <div className={style.grid}>
          {tabImages[value].map((img, index) => {
            return (
              <Link to="/gallery" key={index} className={style.link}>
                <img src={img} alt={`image-${index}`} className={style.img} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
