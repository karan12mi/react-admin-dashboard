import { Box } from "@mui/material";
import Header from "../../components/Header";
import LineChart from "../../components/LineChart";
import { useContext } from "react";
import DataContext from "../../data/DataContext";

const Line = () => {
  const { isMobile } = useContext(DataContext)
  return (
    <Box m="20px">
      <Header title="Line Chart" subtitle="Simple Line Chart" />
      <Box height="75vh" width={isMobile? "700px": undefined}>
        <LineChart />
      </Box>
    </Box>
  );
};

export default Line;