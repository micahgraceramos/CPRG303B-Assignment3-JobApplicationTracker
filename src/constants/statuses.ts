export type Status = "Applied" | "Interview" | "Offer" | "Rejected";

export const STATUSES: Status[] = ["Applied", "Interview", "Offer", "Rejected"];

export const STATUS_COLOURS = {
  Applied: "#4A78B5",
  Interview: "#A8710A",
  Offer: "#3A8A5C",
  Rejected: "#A05C6E",
};

export const STATUS_BACKGROUNDS = {
  Applied: "#E6EFFA",
  Interview: "#FDF1D8",
  Offer: "#E3F4EA",
  Rejected: "#F7E7EB",
};
