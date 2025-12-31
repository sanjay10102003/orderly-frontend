import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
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
import {
  Person,
  Mail,
  Public,
  Lock,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type RegisterFormValues = {
  name: string;
  email: string;
  region: string;
  password: string;
  confirmPassword: string;
};

const schema: yup.ObjectSchema<RegisterFormValues> = yup.object({
  name: yup.string().trim().required("Full name is required"),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Email is required"),
  region: yup.string().trim().required("Region is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minimum 8 characters"),
  confirmPassword: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Passwords do not match"),
});

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const methods = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      region: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    resolver: yupResolver(schema),
  });

  const { handleSubmit, control, watch, formState } = methods;

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");
  const passwordMismatch =
    !!password && !!confirmPassword && password !== confirmPassword;

  const onSubmit = async (data: RegisterFormValues) => {
    // later: POST /api/auth/register  (role = CUSTOMER by default)
    console.log({
      name: data.name,
      email: data.email,
      region: data.region,
      password: data.password,
    });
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
            sx={{ letterSpacing: -0.5, mb: 3 }}
          >
            Create account
          </Typography>

          <FormProvider {...methods}>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ display: "grid", gap: 2 }}
            >
              {/* Full name */}
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Full name"
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              />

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

              {/* Region */}
              <Controller
                name="region"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Region"
                    fullWidth
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Public fontSize="small" />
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
                    error={!!fieldState.error}
                    helperText={
                      fieldState.error?.message || "Minimum 8 characters"
                    }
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

              {/* Confirm Password */}
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    label="Confirm password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    error={!!fieldState.error || passwordMismatch}
                    helperText={fieldState.error?.message}
                  />
                )}
              />

              {passwordMismatch && (
                <Alert
                  severity="error"
                  sx={{
                    borderRadius: 3,
                    backgroundColor: "rgba(239,68,68,0.14)",
                  }}
                >
                  Passwords do not match.
                </Alert>
              )}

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
                {formState.isSubmitting ? "Creating..." : "Create account"}
              </Button>

              <Typography
                variant="body2"
                color="rgba(255,255,255,0.75)"
                sx={{ mt: 1 }}
              >
                Already have an account?{" "}
                <Link
                  component={RouterLink}
                  to="/login"
                  underline="hover"
                  fontWeight={800}
                >
                  Sign in
                </Link>
              </Typography>
            </Box>
          </FormProvider>
        </Paper>
      </Container>
    </Box>
  );
}
