import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQSection() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="text-4xl font-bold">FAQ</h2>
                <div className="mt-10 max-w-3xl">
                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Supported OpenAPI version?</AccordionTrigger>
                            <AccordionContent>OpenAPI 3.x JSON specifications.</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Is OpenAPI stored?</AccordionTrigger>
                            <AccordionContent>Yes securely.</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Multiple APIs?</AccordionTrigger>
                            <AccordionContent>Yes.</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                            <AccordionTrigger>MCP clients?</AccordionTrigger>
                            <AccordionContent>Claude, Cursor, custom MCP clients.</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
