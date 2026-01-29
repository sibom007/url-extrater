"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";

/* ----------------------------- Schema ----------------------------- */

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

/* ----------------------------- Component ----------------------------- */

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [isLoading, setIsLoading] = React.useState(false);

  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "vaispark400@gmail.com",
      password: "Sibom1234",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    setIsLoading(true);
    await authClient.signIn.email(
      {
        email: values.email,
        password: values.password,
      },
      {
        onSuccess: () => {
          router.push("/dashboard");
          toast.success("Login successfully!");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message ?? "An unexpected error occurred!");
          setIsLoading(false);
        },
        onSettled: () => {
          setIsLoading(false);
        },
      },
    );
  }

  return (
    <div className={cn("flex flex-col gap-3", className)} {...props}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          {/* Header (unchanged) */}
          <div className="flex flex-col items-center gap-2 text-center">
            <Link
              href="/"
              className="flex flex-col items-center gap-2 font-medium">
              <div className="flex size-10 items-center justify-center rounded-md">
                <Image
                  src={"/logo.svg"}
                  alt="logo"
                  width={50}
                  height={50}
                />
              </div>
              <span className="sr-only">Url Extracter</span>
            </Link>
            <h1 className="text-xl font-bold">Welcome to Url Extracter</h1>
            <FieldDescription>
              Don&apos;t have an account? <Link href="/signUp">Sign up</Link>
            </FieldDescription>
          </div>

          {/* Fields */}
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              placeholder="sbo@gmail.com"
              id="email"
              type="email"
              {...form.register("email")}
              disabled={isLoading}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              placeholder="********"
              {...form.register("password")}
              disabled={isLoading}
            />
            {form.formState.errors.password && (
              <p className="text-sm text-destructive">
                {form.formState.errors.password.message}
              </p>
            )}
          </Field>

          <Field>
            <Button isLoading={isLoading} disabled={isLoading} type="submit">
              Login
            </Button>
          </Field>
        </FieldGroup>
      </form>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
