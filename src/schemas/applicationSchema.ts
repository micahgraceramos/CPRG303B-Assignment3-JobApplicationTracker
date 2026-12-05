import { z } from "zod";

export const getToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

export const applicationSchema = z
  .object({
    company: z.string().trim().min(1, "Enter the company name."),
    jobTitle: z.string().trim().min(1, "Enter the job title."),
    location: z.string().trim().min(1, "Enter a city, or type Remote."),
    dateApplied: z.string().regex(DATE_FORMAT, "Use the format YYYY-MM-DD, for example 2026-09-30."),
    status: z.enum(["Applied", "Interview", "Offer", "Rejected"], "Choose a status."),
    salaryMin: z.string().regex(/^\d*$/, "Numbers only, no $ or commas."),
    salaryMax: z.string().regex(/^\d*$/, "Numbers only, no $ or commas."),
    interviewDate: z
      .string()
      .regex(DATE_FORMAT, "Use the format YYYY-MM-DD, for example 2026-10-15.")
      .or(z.literal("")),
    offerAmount: z.string().regex(/^\d*$/, "Whole dollars only, no $, commas or decimals."),
    contactEmail: z.email("Enter a valid email, or leave it empty.").or(z.literal("")),
    notes: z.string().max(500, "Keep notes to 500 characters or fewer."),
  })

  .refine((data) => data.dateApplied <= getToday(), {
    message: "The date applied can't be in the future.",
    path: ["dateApplied"],
  })

  .refine(
    (data) =>
      data.salaryMin === "" ||
      data.salaryMax === "" ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "The maximum salary must be the same as or more than the minimum.",
      path: ["salaryMax"],
    }
  )

  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date.",
    path: ["interviewDate"],
  })

  .refine((data) => data.interviewDate === "" || data.interviewDate >= data.dateApplied, {
    message: "The interview can't be before the date you applied.",
    path: ["interviewDate"],
  })

  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount in whole dollars.",
    path: ["offerAmount"],
  })

  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: "Only an Offer has an offer amount. Clear this box, or set the status to Offer.",
    path: ["offerAmount"],
  });

export type ApplicationValues = z.infer<typeof applicationSchema>;

export type Application = ApplicationValues & { id: string };

export const emptyApplication: ApplicationValues = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: getToday(),
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
};
