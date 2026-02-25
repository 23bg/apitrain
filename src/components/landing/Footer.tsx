import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const links = [
    { label: "GitHub", href: "https://github.com" },
    { label: "Twitter", href: "https://twitter.com" },
    { label: "Contact", href: "mailto:contact@apitrain.cloud" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
];

export default function Footer() {
    return (
        <footer className="bg-background py-24 pt-12">
            <div className="mx-auto max-w-6xl px-6">
                <Separator />
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-500">
                    <p>© {new Date().getFullYear()} apitrain.cloud</p>
                    <nav className="flex flex-wrap gap-4">
                        {links.map((link) => (
                            <Link key={link.label} href={link.href} className="hover:text-zinc-700">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
