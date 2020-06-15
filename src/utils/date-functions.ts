import { format } from "date-fns";

export const formatDate = (
  date: Date,
  formatString: string = "E, dd-MM-yyyy"
) => {
  return format(date, formatString);
};
