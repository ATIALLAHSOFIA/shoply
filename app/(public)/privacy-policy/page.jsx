import PageTitle from "@/components/PageTitle";

const sections = [
    {
        title: "What we collect",
        text: "We only collect what we need to run the shop:",
        items: [
            "Account details from sign-in: your name, email address and profile picture, provided by our sign-in service, Clerk.",
            "Cart and wishlist: the items you add are stored in your own browser, not on our servers.",
            "Orders: if you place an order, we store the order details and the delivery address you enter.",
        ],
    },
    {
        title: "Why we collect it",
        text: "We use this data to sign you in, show your cart and wishlist, process and deliver your orders, and contact you about them. We don't use it for advertising.",
    },
    {
        title: "We don't sell your data",
        text: "We never sell, rent or trade your personal data. We only share it with the services needed to run the site, such as Clerk for sign-in, and only for that purpose.",
    },
    {
        title: "Cookies",
        text: "We use cookies only to keep you signed in. Your wishlist is saved in your browser's local storage. We don't use tracking or advertising cookies.",
    },
    {
        title: "How long we keep data",
        text: "We keep your account and order data while your account is active. Cart and wishlist data stays in your browser until you clear it. When you ask us to delete your data, we remove it within 30 days.",
    },
    {
        title: "Deleting your data",
        text: "You can ask us to delete your account and all related data at any time. Email us from the address linked to your account and we'll confirm when it's done.",
    },
    {
        title: "Contact",
        text: "Questions about this policy? Email us at contact@shoply.example.",
    },
];

export default function PrivacyPolicy() {
    return (
        <div className="min-h-[70vh] mx-6 text-slate-600">
            <div className="max-w-7xl mx-auto mb-32">
                <PageTitle heading="Privacy Policy" text="Last updated: November 2026" linkText="Go to home" />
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
