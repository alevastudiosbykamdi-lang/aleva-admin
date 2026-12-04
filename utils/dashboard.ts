export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (date: string) => {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const getUpcomingDate = (date: string) => {
  const currentYear = new Date().getFullYear();
  const parsed = new Date(`${date} ${currentYear}`);

  if (Number.isNaN(parsed.getTime())) return null;

  if (parsed.getTime() < new Date().setHours(0, 0, 0, 0)) {
    parsed.setFullYear(currentYear + 1);
  }

  return parsed;
};

export const getStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case "confirmed":
    case "completed":
    case "paid":
      return "bg-[#edf3e9] text-[#58734d]";

    case "pending_review":
    case "pending":
      return "bg-[#faf0df] text-[#a47736]";

    case "cancelled":
    case "rejected":
      return "bg-[#f9e9e6] text-[#ae5d50]";

    default:
      return "bg-[#f1efec] text-[#82796f]";
  }
};