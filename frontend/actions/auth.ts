"use server";

import { registerUserService } from "@/lib/strapi";
import { type FormState } from "@/validations/auth";
import { SignupFormSchema } from "@/validations/auth";
import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import path from "path";

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 7 days
  path: "/",
  httpOnly: true,
  domain: process.env.NODE_ENV ?? "localhost",
  secure: process.env.NODE_ENV === "production",
};

export async function registerUserAction(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const fields = {
    username: formData.get("username") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const validatedFields = SignupFormSchema.safeParse(fields);

  if (!validatedFields.success) {
    const flattenedErrors = z.flattenError(validatedFields.error);

    console.log("Validation errors:", flattenedErrors.fieldErrors);

    return {
      success: false,
      message: "Validation failed",
      strapiError: null,
      zodErrors: flattenedErrors.fieldErrors,
      data: fields,
    };
  }

  const response = await registerUserService(validatedFields.data);

  if (!response || response.error) {
    return {
      success: false,
      message: "Registration failed",
      strapiError: response?.error,
      zodErrors: null,
      data: fields,
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("jwt", response.jwt, cookieConfig);
  redirect("/dashboard");
}
