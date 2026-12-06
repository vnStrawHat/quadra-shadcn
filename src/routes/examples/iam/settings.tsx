import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { Globe, Save, ShieldAlert } from "lucide-react"

import { TOASTER } from "@/examples/iam/data"
import { PageHeader } from "@/examples/iam/page"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

export const Route = createFileRoute("/examples/iam/settings")({
  component: SettingsPage,
})

const initialPolicy = {
  mfa: "admins",
  passkeys: true,
  sms: false,
  grace: "7",
  minLength: "12",
  breached: true,
  rotation: false,
  idle: "30",
  maxSession: "12h",
  rememberDevice: true,
  allowlist: "10.0.0.0/8\n203.0.113.0/24",
  enforceAllowlist: false,
}

type Policy = typeof initialPolicy

const mfaOptions = [
  { value: "off", title: "Optional", description: "People can enroll, nobody is forced to." },
  { value: "admins", title: "Required for admins", description: "Owners and admins must enroll before their next sign-in." },
  { value: "everyone", title: "Required for everyone", description: "New users get a grace period to enroll." },
]

const cidr = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d|[12]\d|3[0-2])$/

function validate(policy: Policy) {
  const errors: Partial<Record<keyof Policy, string>> = {}
  const length = Number(policy.minLength)
  if (!Number.isInteger(length) || length < 8 || length > 128) errors.minLength = "Use a whole number from 8 to 128."
  const idle = Number(policy.idle)
  if (!Number.isInteger(idle) || idle < 5 || idle > 1440) errors.idle = "Use 5 to 1440 minutes."
  const bad = policy.allowlist
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !(cidr.test(line) && line.split(/[./]/).slice(0, 4).every((n) => Number(n) <= 255)))
  if (bad.length) errors.allowlist = `Not a valid IPv4 range: ${bad.join(", ")}`
  if (policy.enforceAllowlist && !policy.allowlist.trim()) errors.allowlist = "Add at least one range before enforcing."
  return errors
}

function SettingsPage() {
  const [policy, setPolicy] = useState(initialPolicy)
  const [saved, setSaved] = useState(initialPolicy)
  const [errors, setErrors] = useState<Partial<Record<keyof Policy, string>>>({})
  const dirty = JSON.stringify(policy) !== JSON.stringify(saved)

  const set = <K extends keyof Policy>(key: K, value: Policy[K]) => setPolicy((p) => ({ ...p, [key]: value }))

  const discard = () => {
    setPolicy(saved)
    setErrors({})
  }

  const save = () => {
    const next = validate(policy)
    setErrors(next)
    if (Object.keys(next).length) {
      toast.error("Some settings need fixing", { ...TOASTER, description: Object.values(next)[0] })
      return
    }
    setSaved(policy)
    toast.success("Security settings saved", { ...TOASTER, description: "Policies apply at each person's next sign-in." })
  }

  return (
    <>
      <PageHeader title="Security settings" description="Organization-wide policies for authentication and sessions.">
        <Button variant="ghost" disabled={!dirty} onClick={discard}>
          Discard
        </Button>
        <Button disabled={!dirty} onClick={save}>
          <Save data-icon="inline-start" />
          Save changes
        </Button>
      </PageHeader>

      <Tabs defaultValue="auth" className="gap-4">
        <TabsList>
          <TabsTrigger value="auth">Authentication</TabsTrigger>
          <TabsTrigger value="passwords">Passwords</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
        </TabsList>

        <TabsContent value="auth">
          <Card>
            <CardHeader>
              <CardTitle>Multi-factor authentication</CardTitle>
              <CardDescription>Who must have a second factor, and which factors count.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <FieldSet>
                  <FieldLegend variant="label">Enforcement</FieldLegend>
                  <RadioGroup value={policy.mfa} onValueChange={(value) => set("mfa", String(value))} className="grid gap-3 md:grid-cols-3">
                    {mfaOptions.map((option) => (
                      <FieldLabel key={option.value} htmlFor={`mfa-${option.value}`}>
                        <Field orientation="horizontal">
                          <FieldContent>
                            <FieldTitle>{option.title}</FieldTitle>
                            <FieldDescription>{option.description}</FieldDescription>
                          </FieldContent>
                          <RadioGroupItem value={option.value} id={`mfa-${option.value}`} />
                        </Field>
                      </FieldLabel>
                    ))}
                  </RadioGroup>
                </FieldSet>
                {policy.mfa === "everyone" && (
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="grace">Grace period for new users</FieldLabel>
                      <FieldDescription>Time to enroll before sign-in is blocked.</FieldDescription>
                    </FieldContent>
                    <NativeSelect id="grace" value={policy.grace} onChange={(e) => set("grace", e.target.value)}>
                      <NativeSelectOption value="0">None</NativeSelectOption>
                      <NativeSelectOption value="3">3 days</NativeSelectOption>
                      <NativeSelectOption value="7">7 days</NativeSelectOption>
                      <NativeSelectOption value="14">14 days</NativeSelectOption>
                    </NativeSelect>
                  </Field>
                )}
                <FieldSeparator />
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="passkeys">Passkeys</FieldLabel>
                    <FieldDescription>Phishing-resistant. Counts as both password and second factor.</FieldDescription>
                  </FieldContent>
                  <Switch id="passkeys" checked={policy.passkeys} onCheckedChange={(v) => set("passkeys", v)} />
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="sms">SMS codes</FieldLabel>
                    <FieldDescription>Vulnerable to SIM swapping. Only turn on for legacy devices.</FieldDescription>
                  </FieldContent>
                  <Switch id="sms" checked={policy.sms} onCheckedChange={(v) => set("sms", v)} />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="passwords">
          <Card>
            <CardHeader>
              <CardTitle>Password policy</CardTitle>
              <CardDescription>Follows NIST 800-63B: long passwords, no forced rotation.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field data-invalid={!!errors.minLength} className="max-w-xs">
                  <FieldLabel htmlFor="min-length">Minimum length</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="min-length"
                      inputMode="numeric"
                      value={policy.minLength}
                      onChange={(e) => set("minLength", e.target.value)}
                      aria-invalid={!!errors.minLength}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>characters</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError>{errors.minLength}</FieldError>
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="breached">Block breached passwords</FieldLabel>
                    <FieldDescription>Checks new passwords against known leaks (k-anonymity, nothing leaves in clear).</FieldDescription>
                  </FieldContent>
                  <Switch id="breached" checked={policy.breached} onCheckedChange={(v) => set("breached", v)} />
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="rotation">Expire passwords every 90 days</FieldLabel>
                    <FieldDescription>Not recommended. Forced rotation leads to weaker passwords.</FieldDescription>
                  </FieldContent>
                  <Switch id="rotation" checked={policy.rotation} onCheckedChange={(v) => set("rotation", v)} />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sessions">
          <Card>
            <CardHeader>
              <CardTitle>Sessions</CardTitle>
              <CardDescription>How long people stay signed in.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup className="grid gap-6 md:grid-cols-2">
                <Field data-invalid={!!errors.idle}>
                  <FieldLabel htmlFor="idle">Idle timeout</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="idle"
                      inputMode="numeric"
                      value={policy.idle}
                      onChange={(e) => set("idle", e.target.value)}
                      aria-invalid={!!errors.idle}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>minutes</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError>{errors.idle}</FieldError>
                </Field>
                <Field>
                  <FieldLabel htmlFor="max-session">Maximum session length</FieldLabel>
                  <NativeSelect id="max-session" value={policy.maxSession} onChange={(e) => set("maxSession", e.target.value)} className="w-full">
                    <NativeSelectOption value="8h">8 hours</NativeSelectOption>
                    <NativeSelectOption value="12h">12 hours</NativeSelectOption>
                    <NativeSelectOption value="24h">24 hours</NativeSelectOption>
                    <NativeSelectOption value="7d">7 days</NativeSelectOption>
                  </NativeSelect>
                  <FieldDescription>After this, people sign in again even if active.</FieldDescription>
                </Field>
                <Field orientation="horizontal" className="md:col-span-2">
                  <FieldContent>
                    <FieldLabel htmlFor="remember">Remember trusted devices for 30 days</FieldLabel>
                    <FieldDescription>Skips the second factor on a device that already passed it.</FieldDescription>
                  </FieldContent>
                  <Switch id="remember" checked={policy.rememberDevice} onCheckedChange={(v) => set("rememberDevice", v)} />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="network" className="flex flex-col gap-4">
          {policy.enforceAllowlist && (
            <Alert variant="destructive">
              <ShieldAlert />
              <AlertTitle>Check your own IP before saving</AlertTitle>
              <AlertDescription>Sign-ins from outside these ranges are refused, including yours.</AlertDescription>
            </Alert>
          )}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="size-4" />
                IP allowlist
              </CardTitle>
              <CardDescription>Limit sign-in to office and VPN ranges.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field data-invalid={!!errors.allowlist}>
                  <FieldLabel htmlFor="allowlist">Allowed ranges</FieldLabel>
                  <Textarea
                    id="allowlist"
                    rows={5}
                    className="font-mono"
                    value={policy.allowlist}
                    onChange={(e) => set("allowlist", e.target.value)}
                    aria-invalid={!!errors.allowlist}
                  />
                  {errors.allowlist ? (
                    <FieldError>{errors.allowlist}</FieldError>
                  ) : (
                    <FieldDescription>One CIDR range per line, e.g. 198.51.100.0/24.</FieldDescription>
                  )}
                </Field>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="enforce">Enforce allowlist</FieldLabel>
                    <FieldDescription>API tokens are exempt; restrict them per token instead.</FieldDescription>
                  </FieldContent>
                  <Switch
                    id="enforce"
                    checked={policy.enforceAllowlist}
                    onCheckedChange={(v) => set("enforceAllowlist", v)}
                  />
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter>
              <Accordion className="w-full">
                <AccordionItem value="vpn">
                  <AccordionTrigger>What about people travelling?</AccordionTrigger>
                  <AccordionContent>
                    They connect through the corporate VPN, whose egress range is already on the list. Break-glass
                    accounts in the Security group are never blocked.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="ipv6">
                  <AccordionTrigger>Is IPv6 supported?</AccordionTrigger>
                  <AccordionContent>Not yet. IPv6 sign-ins are allowed while the allowlist is IPv4 only.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
