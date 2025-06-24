import * as React from "react";

export function useTabs(initialValue) {
  const [Tabs, setTabs] = React.useState(initialValue);

  const onTabsChange = (value) => {
    setTabs(value);
  };

  return [Tabs, onTabsChange];
}
