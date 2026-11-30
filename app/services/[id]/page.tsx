import ServiceDetail from "@/src/views/services/ServiceDetails"
import { Suspense } from "react"

const page = () => {
  return <Suspense fallback={null}><ServiceDetail/></Suspense>
}

export default page