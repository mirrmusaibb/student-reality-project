import { LoadingState } from "@/components/ui/loading";

export default function Loading() {
  return (
    <div className="container max-w-4xl py-16">
      <LoadingState label="Loading page" />
    </div>
  );
}
