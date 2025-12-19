import { Box } from "@mui/material";
import Header from "../../components/Header";
import BarChart from "../../components/BarChart";
import { useContext } from "react";
import DataContext from "../../data/DataContext";

const Bar = () => {
  const { isMobile } = useContext(DataContext);

  return (
    <Box m="20px">
      <Header title="Bar Chart" subtitle="Simple Bar Chart" />
      <Box height="75vh" width={isMobile ? "700px" : undefined}>
        <BarChart />
      </Box>
    </Box>
  );
};

export default Bar;
