import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/kit/accordion";

const faqs = [
  {
    value: "styles",
    q: "Can I change the styles?",
    a: "Yes. Every part takes a className, and the state lives in data attributes you can target.",
  },
  {
    value: "a11y",
    q: "Is it accessible?",
    a: "ui-sdk handles focus, keyboard and ARIA for every component, tested against the APG patterns.",
  },
  {
    value: "motion",
    q: "What about reduced motion?",
    a: "Transitions shrink to nothing when your system asks for less motion.",
  },
];

export function AccordionDemo() {
  return (
    <Accordion defaultValue={["styles"]} className="max-w-md">
      {faqs.map((faq) => (
        <AccordionItem key={faq.value} value={faq.value}>
          <AccordionTrigger>{faq.q}</AccordionTrigger>
          <AccordionPanel>{faq.a}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
