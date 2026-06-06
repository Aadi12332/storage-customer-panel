import TitleSubtitle from "@/components/common_components/TitleSubtitle";
import { MyProjectPageText } from "@/data/text/MyProjectPageText";
import ProjectsList from "@/components/my_projects/ProjectsList";

const MyProjectsPage = () => {
  return (
    <div className="p-5 space-y-6">
      <TitleSubtitle
        title={MyProjectPageText.header.title}
        subtitle={MyProjectPageText.header.subtitle}
      />
      <ProjectsList />
    </div>
  );
};

export default MyProjectsPage;
