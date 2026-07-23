"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

const CATEGORIES = [
  "All",
  "Marketing",
  "Sales",
  "Customer",
  "Productivity",
  "HR",
  "Development",
];

export default function TemplateFilters() {
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  // دالة البحث مع تأخير (Debounce)
  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    replace(`?${params.toString()}`);
  }, 300);

  // دالة تغيير التصنيف (Category)
  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams);

    if (category && category !== "All") {
      // "All" بدلاً من "A11" (يعني الكل)
      params.set("category", category);
    } else {
      params.delete("category");
    }

    replace(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4  text-muted-foreground" />
        <Input
          defaultValue={searchParams.get("query")?.toString()}
          placeholder="Search templates..."
          className="pl-8"
          onChange={(e) => handleSearch(e.target.value)}
        />

        <Select
          defaultValue={searchParams.get("category")?.toString() || "All"}
          onValueChange={handleCategoryChange}
        >
          <SelectTrigger className="w-full sm:w-45">
            <SelectValue placeholder="Category"/>
          </SelectTrigger>

          <SelectContent>
          {CATEGORIES.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
