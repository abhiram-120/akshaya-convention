import type { EnquiryInput, VenueChoice } from "@/types";
import { useState } from "react";

const INITIAL: EnquiryInput = {
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  venueChoice: "AkshayaConvention",
  message: "",
};

type FormErrors = Partial<Record<keyof EnquiryInput, string>>;

export function useEnquiryForm() {
  const [values, setValues] = useState<EnquiryInput>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!values.name.trim()) newErrors.name = "Name is required";
    if (!values.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[+]?[\d\s-]{8,15}$/.test(values.phone.trim()))
      newErrors.phone = "Enter a valid phone number";
    if (values.email && !/^[^@]+@[^@]+\.[^@]+$/.test(values.email))
      newErrors.email = "Enter a valid email address";
    if (!values.eventDate)
      newErrors.eventDate = "Please select a preferred date";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    field: keyof EnquiryInput,
    value: string | VenueChoice,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSubmitStatus("idle");
  };

  const submit = async (onSubmit: (input: EnquiryInput) => Promise<void>) => {
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await onSubmit(values);
      setSubmitStatus("success");
      setValues(INITIAL);
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    reset,
    submit,
  };
}
