import { WellbourneMicrosite } from "@/components/wellbourne-microsite";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is it safe to stop drinking alcohol suddenly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not always. Physical dependence can make sudden alcohol withdrawal dangerous. Seek medical advice before stopping and call 999 for seizures, severe confusion, hallucinations, collapse or difficulty waking.",
        },
      },
      {
        "@type": "Question",
        name: "What is a medically assisted alcohol detox?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A medically assisted detox is a planned withdrawal from alcohol following clinical assessment, with prescribed medication and monitoring where appropriate.",
        },
      },
      {
        "@type": "Question",
        name: "How long does alcohol detox take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Acute alcohol detox is typically completed within 7 to 10 days, though some guidance allows for a wider window of 3 to 10 days depending on the severity of dependence and any complications. Drinking history, health, previous withdrawals and treatment response all affect the individual timescale. Source: NICE clinical guideline CG100; NHS Trust alcohol detoxification protocols.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between alcohol detox and rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Detox manages physical withdrawal. Rehab addresses the psychological, behavioural and social factors connected with drinking through therapy, structure, recovery planning and aftercare.",
        },
      },
      {
        "@type": "Question",
        name: "Can alcohol detox be completed at home?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some people may be suitable for a properly assessed and supervised community detox. Others need residential or hospital care because of health, withdrawal history, drinking pattern or home circumstances.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <WellbourneMicrosite />
    </>
  );
}
