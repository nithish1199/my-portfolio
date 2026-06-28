import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nithish Kumar — Software Engineer & .NET Full Stack Developer" },
      { name: "description", content: "Senior Software Engineer with 5+ years building scalable enterprise apps in .NET Core, Angular, and Azure across Healthcare, Procurement, and Finance." },
      { property: "og:title", content: "Nithish Kumar — Software Engineer & .NET Full Stack Developer" },
      { property: "og:description", content: "Senior Software Engineer with 5+ years building scalable enterprise apps in .NET Core, Angular, and Azure." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
