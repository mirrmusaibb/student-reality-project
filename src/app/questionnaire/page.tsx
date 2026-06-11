import { Suspense } from "react";
import { LoadingState } from "@/components/ui/loading";
import { QuestionnaireClient } from "@/components/questionnaire/questionnaire-client";

export const metadata = {
  title: "Questionnaire"
};

export default function QuestionnairePage() {
  return (
    <Suspense
      fallback={
        <div className="container max-w-3xl py-16">
          <LoadingState label="Loading questionnaire" />
        </div>
      }
    >
      <QuestionnaireClient />
    </Suspense>
  );
}
