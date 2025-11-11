'use client';

import {
  useMemo,
  useState,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const consultationSchema = z.object({
  fullName: z.string().min(2, "请输入至少两个字符"),
  email: z.string().email("请输入有效邮箱"),
  phone: z.string().min(6, "请输入有效联系电话"),
  serviceInterest: z.string().min(1, "请选择关注的服务领域"),
  organization: z.string().min(2, "请填写所属机构或团队"),
  projectDescription: z
    .string()
    .min(20, "请至少提供 20 字描述，便于我们了解项目背景"),
  preferredContact: z.string().min(1, "请选择偏好的联系渠道"),
});

type ConsultationFormValues = z.infer<typeof consultationSchema>;

const serviceOptions = [
  { label: "Education & Career Consultancy", value: "education" },
  { label: "Community Building & Events", value: "community" },
  { label: "Consumer & Technology Business Development", value: "innovation" },
];

const contactOptions = [
  { label: "Email", value: "email" },
  { label: "Phone / WhatsApp", value: "phone" },
  { label: "LinkedIn", value: "linkedin" },
];

type ConsultationFormProps = {
  initialService?: string;
};

export const ConsultationForm = ({ initialService }: ConsultationFormProps) => {
  const [submitted, setSubmitted] = useState(false);

  const defaultValues = useMemo<ConsultationFormValues>(
    () => ({
      fullName: "",
      email: "",
      phone: "",
      serviceInterest:
        serviceOptions.find((opt) => opt.value === initialService)?.value ?? "",
      organization: "",
      projectDescription: "",
      preferredContact: "",
    }),
    [initialService]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues,
    mode: "onBlur",
  });

  const onSubmit = async (values: ConsultationFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Consultation request:", values);
    setSubmitted(true);
    reset(defaultValues);
  };

  return (
    <div className="w-full max-w-3xl">
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-[32px] bg-mist/80 p-8 shadow-[0_24px_60px_rgba(10,26,46,0.14)] backdrop-blur md:p-12"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <Field
            label="Full Name"
            error={errors.fullName?.message}
            inputProps={{
              placeholder: "e.g. Chen Wei-Lin",
              ...register("fullName"),
            }}
          />
          <Field
            label="Email"
            error={errors.email?.message}
            inputProps={{
              type: "email",
              placeholder: "you@example.com",
              ...register("email"),
            }}
          />
          <Field
            label="Phone"
            error={errors.phone?.message}
            inputProps={{
              placeholder: "+65 6789 0123",
              ...register("phone"),
            }}
          />
          <SelectField
            label="Service Interest"
            error={errors.serviceInterest?.message}
            options={serviceOptions}
            placeholder="Select a pillar"
            {...register("serviceInterest")}
          />
          <Field
            label="Organization"
            error={errors.organization?.message}
            inputProps={{
              placeholder: "Company / School / Association",
              ...register("organization"),
            }}
            className="md:col-span-2"
          />
          <TextareaField
            label="Project Description"
            error={errors.projectDescription?.message}
            textareaProps={{
              rows: 5,
              placeholder:
                "Share your ambitions, challenges, and the transformation you seek.",
              ...register("projectDescription"),
            }}
            className="md:col-span-2"
          />
          <SelectField
            label="Preferred Contact Method"
            error={errors.preferredContact?.message}
            options={contactOptions}
            placeholder="How should we reach you?"
            {...register("preferredContact")}
            className="md:col-span-2"
          />
        </div>
        <div className="mt-8 flex justify-end">
          <motion.button
            type="submit"
            whileHover={{ y: -4, rotateX: 5 }}
            whileTap={{ y: -1 }}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-gilded px-6 py-3 text-[0.9rem] font-medium tracking-wide text-midnight shadow-[0_18px_42px_rgba(201,169,110,0.32)] transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gilded disabled:cursor-not-allowed disabled:opacity-80"
          >
            {isSubmitting ? "Submitting…" : "Submit Consultation Request"}
          </motion.button>
        </div>
      </motion.form>

      <AnimateSuccess submitted={submitted} onClose={() => setSubmitted(false)} />
    </div>
  );
};

type FieldProps = {
  label: string;
  error?: string;
  className?: string;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
};

const Field = ({ label, error, className, inputProps }: FieldProps) => (
  <div className={className}>
    <label className="text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
      {label}
    </label>
    <input
      {...inputProps}
      className="mt-2 w-full rounded-full border border-charcoal/15 bg-white px-5 py-3 text-[0.95rem] text-charcoal outline-none transition-shadow focus:border-midnight/40 focus:shadow-[0_12px_28px_rgba(10,26,46,0.16)]"
    />
    {error ? (
      <p className="mt-2 text-[0.8rem] text-rose-500">{error}</p>
    ) : null}
  </div>
);

type SelectFieldProps = {
  label: string;
  error?: string;
  options: { label: string; value: string }[];
  placeholder?: string;
  className?: string;
} & SelectHTMLAttributes<HTMLSelectElement>;

const SelectField = ({
  label,
  error,
  options,
  placeholder,
  className,
  ...rest
}: SelectFieldProps) => (
  <div className={className}>
    <label className="text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
      {label}
    </label>
    <div className="relative mt-2">
      <select
        {...rest}
        className="w-full appearance-none rounded-full border border-charcoal/15 bg-white px-5 py-3 text-[0.95rem] text-charcoal outline-none transition-shadow focus:border-midnight/40 focus:shadow-[0_12px_28px_rgba(10,26,46,0.16)]"
      >
        <option value="">{placeholder ?? "Select an option"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-charcoal/40">
        ▾
      </span>
    </div>
    {error ? (
      <p className="mt-2 text-[0.8rem] text-rose-500">{error}</p>
    ) : null}
  </div>
);

type TextareaFieldProps = {
  label: string;
  error?: string;
  className?: string;
  textareaProps: TextareaHTMLAttributes<HTMLTextAreaElement>;
};

const TextareaField = ({
  label,
  error,
  className,
  textareaProps,
}: TextareaFieldProps) => (
  <div className={className}>
    <label className="text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-charcoal/60">
      {label}
    </label>
    <textarea
      {...textareaProps}
      className="mt-2 w-full rounded-[24px] border border-charcoal/15 bg-white px-5 py-4 text-[0.95rem] text-charcoal outline-none transition-shadow focus:border-midnight/40 focus:shadow-[0_12px_28px_rgba(10,26,46,0.16)]"
    />
    {error ? (
      <p className="mt-2 text-[0.8rem] text-rose-500">{error}</p>
    ) : null}
  </div>
);

const AnimateSuccess = ({
  submitted,
  onClose,
}: {
  submitted: boolean;
  onClose: () => void;
}) => {
  if (!submitted) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="mt-6 rounded-[28px] border border-gilded/40 bg-white/90 px-6 py-5 text-midnight shadow-[0_16px_38px_rgba(201,169,110,0.24)]"
      role="status"
    >
      <div className="flex items-center gap-3">
        <CheckCircle2 className="h-6 w-6 text-gilded" />
        <div>
          <p className="font-semibold">提交成功</p>
          <p className="text-[0.9rem] text-charcoal/70">
            感谢您的信任，我们将在一个工作日内与您联系，开启变革之旅。
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-4 text-[0.85rem] font-medium text-gilded transition-colors hover:text-midnight"
      >
        关闭提示
      </button>
    </motion.div>
  );
};
