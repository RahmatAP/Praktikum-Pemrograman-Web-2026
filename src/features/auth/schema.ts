import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("Format email tidak valid").max(191));

export const loginSchema = z.object({ email, password: z.string().min(1, "Password wajib diisi") });

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(100, "Nama terlalu panjang"),
  nim: z.string().trim().max(30, "NIM terlalu panjang").transform((v) => v || null),
  email,
  password: z.string().min(6, "Password minimal 6 karakter")
    .refine((v) => new TextEncoder().encode(v).length <= 72, "Password terlalu panjang"),
});
