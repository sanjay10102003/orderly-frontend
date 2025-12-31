import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Link,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Mail, Visibility, VisibilityOff, Lock } from "@mui/icons-material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { loginAsync } from "../../redux/userSlice";
import { useDispatch } from "react-redux";

type LoginFormValues = {
  email: string;
  password: string;
};

const schema: yup.ObjectSchema<LoginFormValues> = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Min 6 characters"),
});

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const methods = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
    resolver: yupResolver(schema),
  });

  const { handleSubmit, control, formState } = methods;

  const onSubmit = async (data: any) => {
    console.log("login payload:", data);
    try {
      let login = await dispatch((loginAsync(data) as any));
    } catch (err) {}
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        minWidth: "100vw",
        display: "grid",
        placeItems: "center",
        py: 6,
        background: "linear-gradient(180deg, #0b1020 0%, #070A14 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 4,
            border: "1px solid rgba(255,255,255,0.10)",
            backgroundColor: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
          }}
        >
          <Typography
            variant="h4"
            fontWeight={900}
            sx={{ letterSpacing: -0.5 }}
          >
            Sign in
          </Typography>
          <Typography color="rgba(255,255,255,0.7)" sx={{ mt: 1, mb: 3 }}>
            Use your email and password to continue
          </Typography>

          <FormProvider {...methods}>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ display: "grid", gap: 2 }}
            >
              {/* Email */}
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Email"
                    type="email"
                    fullWidth
                    autoComplete="email"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Mail fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />

              {/* Password */}
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    autoComplete="current-password"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock fontSize="small" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword((v) => !v)}
                            edge="end"
                            aria-label="toggle password visibility"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={formState.isSubmitting}
                sx={{
                  mt: 1,
                  py: 1.2,
                  borderRadius: 3,
                  fontWeight: 800,
                  textTransform: "none",
                }}
              >
                {formState.isSubmitting ? "Signing in..." : "Sign in"}
              </Button>

              <Typography
                variant="body2"
                color="rgba(255,255,255,0.75)"
                sx={{ mt: 1 }}
              >
                New here?{" "}
                <Link
                  component={RouterLink}
                  to="/register"
                  underline="hover"
                  fontWeight={800}
                >
                  Create account
                </Link>
              </Typography>

              <Typography variant="body2" sx={{ mt: 0.5 }}>
                <Link
                  component="button"
                  underline="hover"
                  onClick={() => navigate("/forgot-password")}
                  sx={{ color: "rgba(255,255,255,0.75)" }}
                >
                  Forgot password?
                </Link>
              </Typography>
            </Box>
          </FormProvider>
        </Paper>
      </Container>
    </Box>
  );
}
