import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";

const VerifyEmail = () => {
  // A dot grid on the theme's muted plane (the page colour in dark)
  return (
    <section className="bg-muted bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_18%,transparent)_1px,transparent_1px)] bg-size-[20px_20px] dark:bg-background min-h-screen flex items-center relative">
      <div className="py-10 md:py-20 max-w-lg px-4 sm:px-0 mx-auto w-full">
        <Card className="px-6 py-8 sm:p-12 relative">
          <CardHeader className="text-center gap-6 p-0">
            <div className="mx-auto">
              <a href="">
                <img
                  src="/assets/logo/logo-icon-black.svg"
                  alt="Quadra shadcn"
                  className="dark:hidden h-10 w-10"
                />
                <img
                  src="/assets/logo/logo-icon-white.svg"
                  alt="Quadra shadcn"
                  className="hidden dark:block h-10 w-10"
                />
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-2xl font-medium text-card-foreground">
                Verify your email
              </CardTitle>
              <CardDescription className="text-sm font-normal text-muted-foreground">
                An activation link has been sent to your email address:
                hello@example.com. Please check your inbox and click on the link
                to complete the activation process.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <form>
              <FieldGroup>
                <Field className="gap-4">
                  <Button type="submit" size={"lg"} className="rounded-xl">
                    Verify Now
                  </Button>
                  <FieldDescription className="text-center text-sm font-normal text-muted-foreground">
                    Didn&apos;t get the email?{" "}
                    <a
                      href="#"
                      className="font-medium text-card-foreground !no-underline"
                    >
                      Resend
                    </a>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default VerifyEmail;
