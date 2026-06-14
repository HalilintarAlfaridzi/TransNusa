import { useMemo, useState } from "react";
import { serviceOptions } from "../../data/siteData";
import { createQuoteSummary, createWhatsAppLink } from "../../utils/whatsapp";
import { Button } from "../common/Button";
import { Icon } from "../common/Icon";

const initialForm = {
  fullName: "",
  companyName: "",
  email: "",
  phoneNumber: "",
  serviceNeeded: "",
  pickupLocation: "",
  destination: "",
  message: "",
};

const requiredFields = [
  "fullName",
  "companyName",
  "email",
  "phoneNumber",
  "serviceNeeded",
  "pickupLocation",
  "destination",
  "message",
];

const labels = {
  fullName: "Full Name",
  companyName: "Company Name",
  email: "Email",
  phoneNumber: "Phone Number",
  serviceNeeded: "Service Needed",
  pickupLocation: "Pickup Location",
  destination: "Destination",
  message: "Message",
};

function validate(form) {
  const errors = {};

  requiredFields.forEach((field) => {
    if (!form[field].trim()) {
      errors[field] = `${labels[field]} is required.`;
    }
  });

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-600">
      {message}
    </p>
  );
}

const inputClasses =
  "mt-2 h-12 w-full rounded-lg border border-slate-300 px-4 text-navy transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function QuoteForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = useMemo(
    () => createWhatsAppLink(createQuoteSummary(form)),
    [form]
  );

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <form
      id="quote"
      className="card-surface scroll-mt-28 p-6 md:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold text-navy">
          Full Name
          <input
            className={inputClasses}
            type="text"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          <FieldError id="fullName-error" message={errors.fullName} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          Company Name
          <input
            className={inputClasses}
            type="text"
            value={form.companyName}
            onChange={(event) => updateField("companyName", event.target.value)}
            aria-describedby={errors.companyName ? "companyName-error" : undefined}
          />
          <FieldError id="companyName-error" message={errors.companyName} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          Email
          <input
            className={inputClasses}
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          <FieldError id="email-error" message={errors.email} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          Phone Number
          <input
            className={inputClasses}
            type="tel"
            value={form.phoneNumber}
            onChange={(event) => updateField("phoneNumber", event.target.value)}
            aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
          />
          <FieldError id="phoneNumber-error" message={errors.phoneNumber} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          Service Needed
          <select
            className={inputClasses}
            value={form.serviceNeeded}
            onChange={(event) => updateField("serviceNeeded", event.target.value)}
            aria-describedby={errors.serviceNeeded ? "serviceNeeded-error" : undefined}
          >
            <option value="">Select service</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          <FieldError id="serviceNeeded-error" message={errors.serviceNeeded} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          Pickup Location
          <input
            className={inputClasses}
            type="text"
            value={form.pickupLocation}
            onChange={(event) => updateField("pickupLocation", event.target.value)}
            aria-describedby={
              errors.pickupLocation ? "pickupLocation-error" : undefined
            }
          />
          <FieldError id="pickupLocation-error" message={errors.pickupLocation} />
        </label>

        <label className="block text-sm font-semibold text-navy md:col-span-2">
          Destination
          <input
            className={inputClasses}
            type="text"
            value={form.destination}
            onChange={(event) => updateField("destination", event.target.value)}
            aria-describedby={errors.destination ? "destination-error" : undefined}
          />
          <FieldError id="destination-error" message={errors.destination} />
        </label>

        <label className="block text-sm font-semibold text-navy md:col-span-2">
          Message
          <textarea
            className="mt-2 min-h-32 w-full rounded-lg border border-slate-300 px-4 py-3 text-navy transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          <FieldError id="message-error" message={errors.message} />
        </label>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <p className="font-bold">
            Thank you. Your quote request demo has been submitted successfully.
          </p>
          <p className="mt-1">
            Our team would contact you shortly in a real implementation.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
          >
            <Icon name="MessageCircle" className="h-4 w-4" />
            Continue on WhatsApp
          </a>
        </div>
      ) : null}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button type="submit">
          <Icon name="Send" className="h-4 w-4" />
          Request Quote
        </Button>
        <Button
          href={createWhatsAppLink(
            "Hello TransNusa Logistics, I want to request a logistics quote."
          )}
          target="_blank"
          rel="noreferrer"
          variant="outline"
        >
          <Icon name="MessageCircle" className="h-4 w-4" />
          Chat on WhatsApp
        </Button>
      </div>
    </form>
  );
}
