import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/PageHeader";
import { AdmissionsCtaBand } from "@/components/shared/Callouts";
import { FacultyDirectory } from "@/components/academics/FacultyDirectory";
import { getAcademicLevels, getFaculty } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Faculty",
  description: "Faculty directory across School and Pre-University departments.",
  path: "/faculty",
});

export default function FacultyPage() {
  const faculty = getFaculty();
  if (faculty.length === 0) {
    notFound();
  }
  const levels = getAcademicLevels();

  return (
    <>
      <PageHeader
        eyebrow="Educators"
        title="Faculty Directory"
        description="Filter approved faculty profiles across school levels and Pre-University (1st & 2nd PUC)."
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: "Faculty" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <FacultyDirectory faculty={faculty} levels={levels} />
        </div>
      </section>

      <AdmissionsCtaBand />
    </>
  );
}
