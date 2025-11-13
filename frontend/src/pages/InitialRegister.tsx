import { Button, Stack, TextField, Typography } from "@mui/material";
import ContainerLoading from "../components/ContainerLoading";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { initialRegister } from "../services/register";
import { toast } from "react-toastify";
import { useFormik } from "formik";

const InitialRegister = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: initialRegister,
    onSuccess: () => {
      toast.success("Pré registro realizado com sucesso!");
    },
    onError: () => toast.error("Erro ao realizar o pré registro!"),
  });

  const { values, handleSubmit, handleChange } = useFormik({
    initialValues: {
      name: "",
      email: "",
      enterprise: "",
      reason: "",
      networkId: "1",
    },
    onSubmit: (values) => {
      mutate(values);
    },
  });

  return (
    <ContainerLoading loading={isPending}>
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
            Cadastrar intenção de registro
          </Typography>
          <Typography variant="subtitle1" fontSize={14} textAlign="center">
            Faça o cadastro da sua intenção de registro aqui.
          </Typography>
          <Stack spacing={2}>
            <TextField
              id="name"
              label="Nome"
              variant="outlined"
              size="small"
              value={values.name}
              onChange={handleChange}
            />
            <TextField
              id="email"
              label="E-mail"
              variant="outlined"
              size="small"
              value={values.email}
              onChange={handleChange}
            />
            <TextField
              id="enterprise"
              label="Empresa"
              variant="outlined"
              size="small"
              value={values.enterprise}
              onChange={handleChange}
            />
            <TextField
              id="reason"
              label="Motivo"
              variant="outlined"
              size="small"
              value={values.reason}
              onChange={handleChange}
            />
            <TextField
              id="networkId"
              label="Network"
              variant="outlined"
              size="small"
            />
          </Stack>
          <Stack spacing={2}>
            <Button variant="contained" onClick={() => handleSubmit()}>
              Cadastrar
            </Button>
            <Button variant="outlined" onClick={() => navigate("/")}>
              Voltar para o início
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </ContainerLoading>
  );
};

export default InitialRegister;
