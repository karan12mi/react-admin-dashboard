import { Box } from "@mui/material";
import Header from "../../components/Header";
import PieChart from "../../components/PieChart";
import { useContext } from "react";
import DataContext from "../../data/DataContext";

const Pie = () => {
  const { isMobile } = useContext(DataContext)
  return (
    <Box m="20px">
      <Header title="Pie Chart" subtitle="Simple Pie Chart" />
      <Box height={!isMobile? "75vh": "30vh"} >
        <PieChart />
      </Box>
    </Box>
  );
};

export default Pie;