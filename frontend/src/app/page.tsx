"use client";

type PostPinResponse = Array<{
  PostOffice?: Array<{
    District: string;
    State: string;
  }>;
}>;

import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

type Field = {
  label: string;
  type: string;
  name: string;
  required?: boolean;
  validation?: string;
};
type Step = { step: number; fields: Field[] };


type FormSchema = { steps: Step[] };
const fetchSchema = async (): Promise<FormSchema> => {
  const res = await fetch("/udyam_form_schema.json");
  return res.json();
};

const Progress = ({ step, total }: { step: number; total: number }) => (
  <div className="w-full flex items-center mb-6">
    {[...Array(total)].map((_, i) => (
      <div
        key={i}
        className={`flex-1 h-2 mx-1 rounded-full ${i < step ? "bg-blue-600" : "bg-gray-300"}`}
      />
    ))}
    <span className="ml-4 text-sm">Step {step} of {total}</span>
  </div>
);

function getYupSchema(fields: Field[]) {
  const shape: Record<string, any> = {};
  fields.forEach((f) => {
    let validator = yup.string();
    if (f.required) validator = validator.required("Required");
    if (f.validation) validator = validator.matches(new RegExp(f.validation), "Invalid format");
    shape[f.name] = validator;
  });
  return yup.object().shape(shape);
}

export default function Home() {
  const [schema, setSchema] = useState<{ steps: Step[] } | null>(null);
  const [step, setStep] = useState(1);
  const [autoFill, setAutoFill] = useState<{ city?: string; state?: string }>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSchema().then(setSchema);
  }, []);

  const currentStep = schema?.steps.find((s) => s.step === step);
  const totalSteps = schema?.steps.length || 2;

  const methods = useForm<Record<string, unknown>>({
    resolver: currentStep ? yupResolver(getYupSchema(currentStep.fields)) : undefined,
    mode: "onChange",
  });
  const { handleSubmit, register, setValue, formState } = methods;

  // Auto-fill city/state from PIN
  const handlePinBlur = async (e: React.FocusEvent<HTMLInputElement>) => {
    const pin: string = e.target.value;
    if (/^[0-9]{6}$/.test(pin)) {
      setLoading(true);
      try {
        const res = await axios.get<PostPinResponse>(`https://api.postalpincode.in/pincode/${pin}`);
        const data = res.data[0]?.PostOffice?.[0];
        if (data) {
          setAutoFill({ city: data.District, state: data.State });
          setValue("city", data.District);
          setValue("state", data.State);
        }
      } catch {}
      setLoading(false);
    }
  };


  const onSubmit = (data: Record<string, unknown>) => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      alert("Form submitted! " + JSON.stringify(data, null, 2));
      // TODO: POST to backend
    }
  };

  if (!schema) return <div className="p-8">Loading form...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-8">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-4 text-center">Udyam Registration</h1>
        <Progress step={step} total={totalSteps} />
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {currentStep?.fields.map((field) => {
              if (field.type === "button") {
                return (
                  <button
                    key={field.name}
                    type="button"
                    className="bg-blue-600 text-white rounded px-4 py-2 mt-2"
                    onClick={() => alert("OTP sent (mock)")}
                  >
                    {field.label}
                  </button>
                );
              }
              if (field.name === "pincode") {
                return (
                  <div key={field.name}>
                    <label className="block mb-1 font-medium">{field.label}</label>
                    <input
                      {...register(field.name)}
                      type="text"
                      className="w-full border rounded px-3 py-2"
                      onBlur={handlePinBlur}
                      maxLength={6}
                    />
                    {formState.errors[field.name] && (
                      <span className="text-red-500 text-xs">{formState.errors[field.name]?.message as string}</span>
                    )}
                    {loading && <span className="text-xs text-gray-500">Fetching city/state...</span>}
                  </div>
                );
              }
              return (
                <div key={field.name}>
                  <label className="block mb-1 font-medium">{field.label}</label>
                  <input
                    {...register(field.name)}
                    type={field.type}
                    className="w-full border rounded px-3 py-2"
                  />
                  {formState.errors[field.name] && (
                    <span className="text-red-500 text-xs">{formState.errors[field.name]?.message as string}</span>
                  )}
                </div>
              );
            })}
            {/* Auto-filled city/state fields (hidden) */}
            {step === 2 && (
              <>
                <input type="hidden" {...register("city")} />
                <input type="hidden" {...register("state")} />
                {autoFill.city && <div className="text-xs text-gray-600">City: {autoFill.city}</div>}
                {autoFill.state && <div className="text-xs text-gray-600">State: {autoFill.state}</div>}
              </>
            )}
            <button
              type="submit"
              className="bg-blue-600 text-white rounded px-4 py-2 mt-4"
            >
              {step < totalSteps ? "Next" : "Submit"}
            </button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
