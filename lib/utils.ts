export { cn } from "cn"


  export const formatPrice = (price: number | null) => {
    if (price === null) return "Contact us";
    return `₦${price.toLocaleString("en-NG")}`;
  };

  export const formatDuration = (minutes: number | null) => {
    if (!minutes) return "Not specified";
    if (minutes < 60) return `${minutes} minutes`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return remainingMinutes
      ? `${hours} hr ${remainingMinutes} min`
      : `${hours} ${hours === 1 ? "hour" : "hours"}`;
  };