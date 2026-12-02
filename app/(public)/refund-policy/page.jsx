import PageTitle from "@/components/PageTitle";

const sections = [
    {
        title: "Demo project",
        text: "Shoply is a demo project built for a portfolio. No real products are sold or delivered, and no real payments are taken, so no refunds are ever due. The policy below is a template showing how returns would work in a real shop.",
    },
    {
        title: "Returns",
        text: "You can return most items within 7 days of delivery. To be accepted, an item must be:",
        items: [
            "unused and in the same condition you received it",
            "in its original packaging, with all accessories and manuals",
            "sent with proof of purchase, such as your order number",
        ],
    },
    {
        title: "Items we can't accept",
        text: "For hygiene reasons, opened earbuds and in-ear headphones can't be returned unless they're faulty. Gift cards and items marked as final sale can't be returned either.",
    },
    {
        title: "Faulty or wrong items",
        text: "If an item arrives damaged, faulty or isn't what you ordered, contact us within 7 days of delivery. We'll replace it or refund you in full, including the return shipping cost.",
    },
    {
        title: "How to start a return",
        text: "Email us with your order number and the reason for the return. We'll reply with return instructions and the address to send the item to.",
    },
    {
        title: "Refunds",
        text: "Once we receive and check your return, we'll email you to confirm. Approved refunds go back to your original payment method within 5 to 10 business days. Original shipping costs are refunded only if the item was faulty or wrong.",
    },
    {
        title: "Contact",
        text: "Questions about returns or refunds? Email us at contact@shoply.example.",
    },
];

export default function RefundPolicy() {
    return (
        <div className="min-h-[70vh] mx-6 text-slate-600">
            <div className="max-w-7xl mx-auto mb-32">
                <PageTitle heading="Refund Policy" text="Last updated: November 2026" linkText="Go to home" />
                <div className="max-w-3xl space-y-8">
                    {sections.map((section) => (
                        <section key={section.title}>
                            <h2 className="text-lg font-medium text-slate-800 mb-2">{section.title}</h2>
                            <p className="leading-relaxed">{section.text}</p>
                            {section.items && (
                                <ul className="list-disc pl-5 mt-2 space-y-1.5 leading-relaxed">
                                    {section.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            )}
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
