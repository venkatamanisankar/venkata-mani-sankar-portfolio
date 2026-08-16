import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const update =
    (key: keyof typeof values) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement
      >,
    ) => {
      setValues((current) => ({
        ...current,
        [key]: event.target.value,
      }));

      if (errors[key]) {
        setErrors((current) => ({
          ...current,
          [key]: undefined,
        }));
      }

      setNotice(null);
    };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // -----------------------------
    // Form validation
    // -----------------------------

    const next: Errors = {};

    if (values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(
        values.email.trim(),
      )
    ) {
      next.email = "Please enter a valid email address.";
    }

    if (values.message.trim().length < 10) {
      next.message =
        "Please write at least 10 characters.";
    }

    setErrors(next);
    setNotice(null);

    if (Object.keys(next).length > 0) {
      return;
    }

    // -----------------------------
    // Get Web3Forms access key
    // -----------------------------

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.error(
        "Web3Forms access key is missing.",
      );

      setNotice(
        "Contact form configuration is missing. Please try again later.",
      );

      return;
    }

    // -----------------------------
    // Start sending
    // -----------------------------

    setSending(true);

    try {
      const formData = new FormData();

      formData.append("access_key", accessKey);
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append("message", values.message.trim());

      formData.append(
        "subject",
        `Portfolio Contact - ${values.name.trim()}`,
      );

      // Optional Web3Forms settings
      formData.append(
        "from_name",
        "Portfolio Contact Form",
      );

      formData.append(
        "replyto",
        values.email.trim(),
      );

      // Convert FormData to JSON
      const formObject = Object.fromEntries(formData);
      const json = JSON.stringify(formObject);

      console.log("Sending contact form...");

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: json,
        },
      );

      const result = await response.json();

      console.log("Web3Forms response:", result);

      // -----------------------------
      // Successful submission
      // -----------------------------

      if (response.ok && result.success) {
        setNotice(
          "Message sent successfully! Thank you for reaching out.",
        );

        setValues({
          name: "",
          email: "",
          message: "",
        });

        setErrors({});

        return;
      }

      // -----------------------------
      // Web3Forms returned an error
      // -----------------------------

      console.error(
        "Web3Forms submission failed:",
        result,
      );

      setNotice(
        result.message ||
          "Something went wrong while sending your message. Please try again.",
      );
    } catch (error) {
      console.error(
        "Contact form request failed:",
        error,
      );

      setNotice(
        "Unable to connect to the email service. Please try again later.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative"
      aria-describedby="contact-form-note"
    >
      {/* Name + Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Your Name"
          value={values.name}
          onChange={update("name")}
          error={errors.name}
          placeholder="Enter your name"
        />

        <Field
          id="email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={update("email")}
          error={errors.email}
          placeholder="you@example.com"
        />
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="text-sm font-medium text-foreground"
        >
          Message
        </label>

        <textarea
          id="message"
          rows={6}
          value={values.message}
          onChange={update("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message
              ? "message-error"
              : undefined
          }
          className="
            mt-2
            w-full
            resize-y
            rounded-xl
            border
            border-border
            bg-background/60
            px-3.5
            py-3
            text-sm
            leading-6
            text-foreground
            outline-none
            transition-all
            duration-300
            placeholder:text-muted-foreground/50
            focus:border-primary/60
            focus:bg-background/80
            focus:ring-2
            focus:ring-primary/10
          "
          placeholder="Tell me about the role, internship or project..."
        />

        {errors.message ? (
          <p
            id="message-error"
            className="mt-2 text-xs text-destructive"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Button + status */}
      <div
        className="
          mt-6
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <button
          type="submit"
          disabled={sending}
          className="
            accent-bar
            inline-flex
            w-fit
            items-center
            gap-2
            rounded-xl
            px-5
            py-3
            text-sm
            font-semibold
            text-primary-foreground
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {sending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </button>

        <p
          id="contact-form-note"
          className="text-xs leading-5 text-muted-foreground"
          role="status"
        >
          {notice ??
            "I'll review your message and get back to you."}
        </p>
      </div>

      {/* Success message */}
      {notice?.startsWith(
        "Message sent successfully",
      ) ? (
        <div
          className="
            mt-5
            flex
            items-start
            gap-3
            rounded-xl
            border
            border-primary/20
            bg-primary/5
            p-4
            text-sm
            text-muted-foreground
          "
        >
          <CheckCircle2
            className="
              mt-0.5
              h-4
              w-4
              shrink-0
              text-primary
            "
          />

          <span>{notice}</span>
        </div>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  error?: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-medium text-foreground"
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${id}-error` : undefined
        }
        placeholder={placeholder}
        className="
          mt-2
          w-full
          rounded-xl
          border
          border-border
          bg-background/60
          px-3.5
          py-3
          text-sm
          text-foreground
          outline-none
          transition-all
          duration-300
          placeholder:text-muted-foreground/50
          focus:border-primary/60
          focus:bg-background/80
          focus:ring-2
          focus:ring-primary/10
        "
      />

      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 text-xs text-destructive"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}