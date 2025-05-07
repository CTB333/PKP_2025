import { Stack, Tabs as MatTabs, Tab, Typography } from "@mui/material";
import React, { ReactNode } from "react";

type TabProps = {
  title: string;
  page: ReactNode;
};

type TabsProps = {
  tabs: TabProps[];
};

export const Tabs = ({ tabs }: TabsProps) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Stack width={"100%"} spacing={4}>
      <MatTabs
        sx={{}}
        variant="fullWidth"
        value={value}
        onChange={handleChange}
      >
        {tabs.map((tab, index) => (
          <Tab
            key={index}
            label={
              <Typography
                fontWeight={value === index ? "bold" : "normal"}
                variant="h5"
              >
                {tab.title}
              </Typography>
            }
            value={index}
          />
        ))}
      </MatTabs>
      {tabs.map((tab, index) => value === index && tab.page)}
    </Stack>
  );
};
