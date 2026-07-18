import { SectionContainer } from "@/components/ui/section-container";
import { WaitlistForm } from "@/components/results/waitlist-form";

export const metadata = {
  title: "Study Updates"
};

export default function WaitlistPage() {
  return (
    <SectionContainer size="narrow">
      <WaitlistForm source="waitlist_page" />
    </SectionContainer>
  );
}
