// Next.js shows this automatically while a page inside [id] is loading.
// (It wraps the page in <Suspense>, which this Next.js version needs for pages that read the id from the URL.)
import Spinner from "@/components/Spinner";

export default function Loading() {
  return <Spinner text="Loading..." />;
}
