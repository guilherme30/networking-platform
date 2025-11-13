import { Stack, Typography } from "@mui/material";
import ContainerLoading from "../../components/ContainerLoading";

const Home = () => {
  return (
    <ContainerLoading loading={false}>
      <Stack>
        <Typography variant="h1">Home</Typography>
      </Stack>
    </ContainerLoading>
  );
};

export default Home;
