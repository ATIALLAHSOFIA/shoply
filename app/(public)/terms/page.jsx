import PageTitle from "@/components/PageTitle";

const sections = [
    {
        title: "Demo project",
        text: "Shoply is a demo project built for a portfolio. No real products are sold or delivered, and no real payments are taken. Any orders you place are for testing only.",
    },
    {
        title: "Using the site",
        text: "By using Shoply you agree to these terms. If you don't agree, please don't use the site.",
    },
    {
        title: "Accounts",
        text: "You can sign in through our sign-in service, Clerk. You're responsible for keeping your account secure and for everything done through it. Please give accurate details and tell us if you think someone else has used your account.",
    },
    {
        title: "Acceptable use",
        text: "When using Shoply, you agree not to:",
        items: [
            "break the law or anyone else's rights",
            "try to access accounts, data or systems that aren't yours",
            "upload harmful code or disrupt the site",
            "copy or scrape the site's content in bulk",
        ],
    },
    {
        title: "Intellectual property",
        text: "Shoply, including its design, branding and original code, is owned by Sofia Ati Allah. Parts of the site are built on GoCart by GreatStackDev, used under the MIT License and credited in THIRD-PARTY-LICENSES.md. You may not copy, redistribute or sell any part of Shoply without written permission.",
    },
    {
        title: "Limitation of liability",
        text: "Shoply is provided \"as is\", without warranties of any kind. As far as the law allows, we aren't liable for any loss or damage that comes from using the site, including errors, downtime or lost data.",
    },
    {
        title: "Changes to these terms",
        text: "We may update these terms from time to time. When we do, we'll change the date at the top of this page. If you keep using the site after a change, you accept the new terms.",
    },
    {
        title: "Contact",
        text: "Questions about these terms? Email us at contact@shoply.example.",
    },
];

export default function Terms() {
    return (
        <div className="min-h-[70vh] mx-6 text-slate-600">
            <div className="max-w-7xl mx-auto mb-32">
                <PageTitle heading="Terms of Service" text="Last updated: November 2026" linkText="Go to home" />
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
