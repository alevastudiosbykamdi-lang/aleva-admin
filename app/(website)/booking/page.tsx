import Booking from "@/src/views/booking/Index"
import { Suspense } from "react"

const page = () => {
  return <Suspense><Booking/></Suspense>
}

export default page