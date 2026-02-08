import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from "next/link"

interface LoginFormProps extends React.ComponentProps<"div"> {
  mode?: "login" | "signup"
}

export function LoginForm({
  className,
  mode = "login",
  ...props
}: LoginFormProps) {
  const isLogin = mode === "login"

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/5">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            {isLogin ? "Welcome back" : "Create an account"}
          </CardTitle>
          <CardDescription>
            {isLogin ? "Login with your Google account" : "Sign up with your Google account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <Button variant="outline" type="button" className="w-full bg-background/50 border-border/50 hover:bg-accent transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 mr-2">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  {isLogin ? "Login with Google" : "Sign up with Google"}
                </Button>
              </Field>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card/50 text-muted-foreground uppercase text-[10px] font-bold tracking-widest">
                Or continue with
              </FieldSeparator>
              {!isLogin && (
                <Field>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                    required
                  />
                </Field>
              )}
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  {isLogin && (
                    <Link
                      href="/forgot-password"
                      className="ml-auto text-xs text-primary hover:underline underline-offset-4"
                    >
                      Forgot your password?
                    </Link>
                  )}
                </div>
                <Input
                  id="password"
                  type="password"
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                  required
                />
              </Field>
              <Field>
                <Button type="submit" className="w-full h-11 font-bold transition-all hover:scale-[1.02] active:scale-[0.98]">
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
                <FieldDescription className="text-center text-sm">
                  {isLogin ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <Link href="/signup" className="text-primary font-medium hover:underline underline-offset-4">
                        Sign up
                      </Link>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <Link href="/login" className="text-primary font-medium hover:underline underline-offset-4">
                        Login
                      </Link>
                    </>
                  )}
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center text-xs text-muted-foreground leading-relaxed">
        By clicking continue, you agree to our{" "}
        <Link href="/terms" className="hover:underline underline-offset-4">Terms of Service</Link> and{" "}
        <Link href="/privacy" className="hover:underline underline-offset-4">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  )
}
