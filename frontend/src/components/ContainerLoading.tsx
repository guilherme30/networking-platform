import { Backdrop, CircularProgress, Container } from "@mui/material";

const ContainerLoading = ({
  loading = false,
  children,
}: {
  loading?: boolean;
  children: any;
}) => {
  return (
    <Container maxWidth={false} style={{ padding: 0, paddingTop: "1rem" }}>
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
      {children}
    </Container>
  );
};

export default ContainerLoading;
