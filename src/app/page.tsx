import {supabase} from "@/lib/supabase";
import BentoGrid from "@/components/BentoGrid";
import HeroTile from "@/components/HeroTile";
import ActivityTile from "@/components/ActivityTile";
import CourseCard from "@/components/CourseCard";
import Sidebar from "@/components/Sidebar";

export default async function Home() {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate loading delay

  const { data: courses, error } = await supabase.from("courses").select("*");

  if (error) {
    console.log("Error fetching courses:", error);
  }

  console.log("Courses:", courses);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />

      <main className="flex-1 p-4 md:p-4">
        <BentoGrid>
          <HeroTile title="Welcome Back" description="12 Day Streak" />

          <ActivityTile
            title="Recent Activity"
            description="You've made progress in your courses."
          />

          {courses?.map((course: any) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              color={course.color}
              index={course.id}
            />
          ))}
        </BentoGrid>
      </main>
    </div>
  );
}
