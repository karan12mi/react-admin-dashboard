import React, { createContext, useState } from "react";
import { useMediaQuery } from "@mui/material";

const DataContext = createContext();

export function DataProvider({ children }) {

  const isMobile = useMediaQuery('(max-width:600px)');
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <DataContext.Provider value={{
      isMobile,
      isCollapsed, 
      setIsCollapsed
    }} >
      {children}
    </DataContext.Provider>
  )
}

export default DataContext