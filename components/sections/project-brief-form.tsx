"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { CheckCircle, Loader2, Send, X } from "lucide-react"
import { contact } from "@/content/contact"
import { services } from "@/content/services"
import { track } from "@/lib/analytics"
import { CHAT_PREFILL_KEY } from "@/lib/chat/protocol"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Formspree form IDs are public (they ship to the browser), so a fallback is safe.
const FORMSPREE_ENDPOINT = `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "xpwzljbl"}`

const projectTypes = [...services.map((service) => service.title), "Other"]

interface Brief {
  name: string
  email: string
  projectType: string
  budget: string
  timeline?: string
  message: string
  package?: string
  /** Honeypot: real visitors never see or fill this field. */
  company_website?: string
}

/** Validation rules, kept next to the fields they describe. */
const rules = {
  name: { required: "Please enter your name", minLength: { value: 2, message: "Please enter your name" } },
  email: {
    required: "Please enter your email address",
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email address" },
  },
  projectType: { required: "Please choose a project type" },
  budget: { required: "Please choose a budget range" },
  message: {
    required: "Please describe your project",
    minLength: { value: 20, message: "A few more details help me give an accurate quote (20+ characters)" },
    maxLength: { value: 5000, message: "Please keep it under 5000 characters" },
  },
} as const

const fieldClass =
  "w-full rounded-lg border border-border bg-background/60 px-3 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive"

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground/80">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ProjectBriefForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Brief>({ defaultValues: { projectType: "", budget: "", timeline: "" } })

  const selectedPackage = watch("package")

  // The AI assistant can hand over what the visitor told it (same page: event; other page: sessionStorage).
  useEffect(() => {
    const prefill = (text: string | null) => {
      if (!text) return
      setValue(
        "message",
        `From my chat with your assistant:

${text}`,
        { shouldValidate: false },
      )
      try {
        sessionStorage.removeItem(CHAT_PREFILL_KEY)
      } catch {
        // ignore
      }
    }
    try {
      prefill(sessionStorage.getItem(CHAT_PREFILL_KEY))
    } catch {
      // ignore
    }
    const onPrefill = (e: Event) => prefill((e as CustomEvent<string>).detail)
    window.addEventListener(CHAT_PREFILL_KEY, onPrefill)
    return () => window.removeEventListener(CHAT_PREFILL_KEY, onPrefill)
  }, [setValue])

  // "Get a quote" buttons in the Pricing section carry data-package; remember which one was clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-package]")
      if (el?.dataset.package) setValue("package", el.dataset.package)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [setValue])

  const onSubmit = async (data: Brief) => {
    setStatus("idle")
    // Bots fill the hidden honeypot field; pretend success and drop the submission.
    if (data.company_website) return setStatus("success")
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `New project brief from ${data.name}` }),
      })
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
      track("brief_submitted", { projectType: data.projectType, budget: data.budget })
      setStatus("success")
      reset()
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-12 text-center">
        <CheckCircle className="h-14 w-14 text-green-600 dark:text-green-400" aria-hidden="true" />
        <h3 className="text-2xl font-bold text-foreground">{contact.successTitle}</h3>
        <p className="max-w-sm text-muted-foreground">{contact.successMessage}</p>
        <Button variant="outline" className="mt-2 rounded-full" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    )
  }

  const describedBy = (name: keyof Brief) => (errors[name] ? `${name}-error` : undefined)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {selectedPackage && (
        <p className="flex items-center justify-between rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-foreground">
          <span>
            Interested in the <strong>{selectedPackage}</strong> package
          </span>
          <button
            type="button"
            onClick={() => setValue("package", undefined)}
            aria-label="Remove package selection"
            className="rounded p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            className={fieldClass}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            {...register("name", rules.name)}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            {...register("email", rules.email)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field id="projectType" label="Project type" error={errors.projectType?.message}>
          <select
            id="projectType"
            className={fieldClass}
            aria-invalid={!!errors.projectType}
            aria-describedby={describedBy("projectType")}
            {...register("projectType", rules.projectType)}
          >
            <option value="" disabled>
              Choose…
            </option>
            {projectTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Budget" error={errors.budget?.message}>
          <select
            id="budget"
            className={fieldClass}
            aria-invalid={!!errors.budget}
            aria-describedby={describedBy("budget")}
            {...register("budget", rules.budget)}
          >
            <option value="" disabled>
              Choose…
            </option>
            {contact.budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </Field>
        <Field id="timeline" label="Timeline (optional)">
          <select id="timeline" className={fieldClass} {...register("timeline")}>
            <option value="">No preference</option>
            {contact.timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Project details" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="What are you building, who is it for, and is there a site you like the style of?"
          className={cn(fieldClass, "resize-y")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          {...register("message", rules.message)}
        />
      </Field>

      {/* Honeypot, hidden from people and screen readers */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("company_website")}
      />

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          Something went wrong sending your brief. Please try again or email me directly.
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-full text-base font-semibold">
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send aria-hidden="true" />
            Send Project Brief
          </>
        )}
      </Button>
    </form>
  )
}
