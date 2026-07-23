import connectToDatabase from "@/lib/db";
import { Template } from "@/models/Temblates";
import TemplateGrid from "@/components/tembalets/tembalet-grid";
import TemplateFilters from "@/components/tembalets/tempalet-filters";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Automation Templates",
  description: "Browse and use pre-built automation templates.",
};

export default async function TemplatesPage(props: {
  searchParams: Promise<{ query?: string; category?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query?.toLowerCase() || "";
  const category = searchParams?.category || "All";

  await connectToDatabase();

  const allTemplates = await Template.find({}).sort({
    isPopular: -1,
    createdAt: -1,
  });

  const plainTemplates = JSON.parse(JSON.stringify(allTemplates));

  const filteredTemplates = plainTemplates.filter((templete: any) => {
    const matchesQuery =
      templete?.name?.toLowerCase().includes(query) ||
      templete?.description?.toLowerCase().includes(query) ||
      templete?.tags?.some((tag: string) => tag.toLowerCase().includes(query));

    const matchesCategory =
      category === "All" || templete.category === category;

    return matchesQuery && matchesCategory;
  });

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Automation Templates
        </h1>

        <p className="text-muted-foreground">
          Jumpstart your workflow with our collection of pre-built automation
          templates.
        </p>
      </div>

      <TemplateFilters/>

      <TemplateGrid   templates={filteredTemplates} />
    </div>
  );
}
