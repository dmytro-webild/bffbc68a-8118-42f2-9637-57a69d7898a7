"use client";

import ReactLenis from "lenis/react";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import TeamCardEleven from "@/components/sections/team/TeamCardEleven";
import { Zap, Shield, Mail, Award, Camera, Briefcase, Code } from "lucide-react";

export default function PortfolioPage() {
    const navItems = [
        { name: "Work", id: "work" },
        { name: "Services", id: "services" },
        { name: "Contact", id: "contact" },
    ];

    return (
        <ThemeProvider defaultButtonVariant="hover-bubble" defaultTextAnimation="entrance-slide" borderRadius="pill" contentWidth="medium" sizing="medium" background="none" cardStyle="gradient-bordered" primaryButtonStyle="primary-glow" secondaryButtonStyle="layered" headingFontWeight="medium">
            <ReactLenis root>
                <NavbarLayoutFloatingInline
                    navItems={navItems}
                    brandName="Djasa"
                    button={{ text: "Hire Me", href: "#contact" }}
                />
                <HeroSplitDoubleCarousel
                    title="Djasa - Crafting Digital Excellence"
                    description="Creative developer and designer bringing vision to reality through modern web solutions."
                    background={{ variant: "rotated-rays-animated-grid" }}
                    leftCarouselItems={[
                        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image5.avif", imageAlt: "Project 1" },
                        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image7.avif", imageAlt: "Project 2" },
                    ]}
                    rightCarouselItems={[
                        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/luxury-travel-agency/testimonial/testimonial1.webp", imageAlt: "Project 3" },
                        { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image8.avif", imageAlt: "Project 4" },
                    ]}
                    buttons={[{ text: "View Work", href: "#work" }, { text: "Contact Me", href: "#contact" }]}
                />
                <TeamCardEleven
                    id="work"
                    title="Selected Work"
                    description="A collection of recent projects and creative endeavors."
                    textboxLayout="default"
                    useInvertedBackground={false}
                    animationType="slide-up"
                    groups={[
                        {
                            id: "web",                            groupTitle: "Web Development",                            members: [
                                { id: "p1", title: "SaaS Platform", subtitle: "Full-stack Development", detail: "Built a robust SaaS solution with real-time analytics.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image5.avif" },
                                { id: "p2", title: "E-commerce Portal", subtitle: "Frontend & UX", detail: "Custom e-commerce store with high conversion rates.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image7.avif" },
                            ]
                        }
                    ]}
                />
                <ContactSplit
                    id="contact"
                    tag="Let's Connect"
                    title="Have a project in mind?"
                    description="I am currently available for freelance work and collaborations. Let's build something great together."
                    background={{ variant: "animated-grid" }}
                    useInvertedBackground={false}
                    inputPlaceholder="Enter your email"
                    buttonText="Send Message"
                />
                <FooterMedia
                    logoText="Djasa"
                    imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/skincare/image5.avif"
                    columns={[
                        { title: "Navigation", items: [{ label: "Work", href: "#work" }, { label: "Services", href: "#services" }] },
                        { title: "Connect", items: [{ label: "Twitter", href: "#" }, { label: "GitHub", href: "#" }] },
                        { title: "Legal", items: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }] }
                    ]}
                    copyrightText="© 2025 Djasa. All rights reserved."
                />
            </ReactLenis>
        </ThemeProvider>
    );
}