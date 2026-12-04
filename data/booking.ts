export const inspirationPhotos = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1776266099566-676119a0f06e?w=600&h=700&fit=crop&auto=format",
      label: "Golden Hour",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1784796639738-c8c06b8a89c2?w=600&h=700&fit=crop&auto=format",
      label: "Cinematic",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1536766768598-e09213fdcf22?w=600&h=700&fit=crop&auto=format",
      label: "Editorial",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1605818438038-63421e6c06ba?w=600&h=700&fit=crop&auto=format",
      label: "Natural Light",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1779893529816-e6f028209a3d?w=600&h=700&fit=crop&auto=format",
      label: "Silhouette",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1770301312392-d03cc3dede90?w=600&h=700&fit=crop&auto=format",
      label: "Romantic",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1563170446-9c3c0622d8a9?w=600&h=700&fit=crop&auto=format",
      label: "Clean & Bright",
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1674932668403-33398b81c92f?w=600&h=700&fit=crop&auto=format",
      label: "Moody",
    },
  ];
  
  export const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "1:00 PM",
    "2:30 PM",
    "4:00 PM",
    "5:30 PM",
  ];
  
  export type BookingDetails = {
    location: string;
    people: string;
    requests: string;
    notes: string;
    email:string;
    phoneNumber:string;
  };
  
  export const initialBookingDetails: BookingDetails = {
    location: "",
    people: "",
    requests: "",
    notes: "",
    email:"",
    phoneNumber:""
  };
  
  export const buildDays = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
  
    const days: (Date | null)[] = [];
  
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
  
    for (let day = 1; day <= lastDate; day++) {
      days.push(new Date(year, month, day));
    }
  
    return days;
  };
  
  export const isAvailable = (date: Date) => {
    const now = new Date();
    const diff = (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    const day = date.getDay();
  
    return diff > 1 && diff < 90 && day !== 0;
  };