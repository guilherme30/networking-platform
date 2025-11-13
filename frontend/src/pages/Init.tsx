import { Button, Stack, Typography } from "@mui/material";
import ContainerLoading from "../components/ContainerLoading";
import { useNavigate } from "react-router-dom";

const Init = () => {
  const navigate = useNavigate();

  return (
    <ContainerLoading loading={false}>
      <Stack
        sx={{
          height: "97vh",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Stack
          spacing={1}
          sx={{
            width: "40%",
            backgroundColor: "whitesmoke",
            borderRadius: 2,
            padding: 2,
            boxShadow: 2,
          }}
        >
          <Typography
            variant="h1"
            fontSize={24}
            fontWeight={600}
            textAlign="center"
          >
            Networking Platform
          </Typography>
          <Typography variant="subtitle1" fontSize={14} textAlign="center">
            Bem vindo ao nosso sistema de networking. Aqui você poderá acessar a
            área de login ou realizar a intenção de registro.
          </Typography>
          <Stack spacing={2}>
            <Button variant="contained">
              Clique aqui para ir para o login
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate("/initial-register")}
            >
              Clique para fazer o registro
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </ContainerLoading>
  );
};

export default Init;
