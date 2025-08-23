import TheDashbaordLayout from "@/modules/dashboard/ui/layout/dashboard-layout";

const  DashbaordLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <TheDashbaordLayout>
      {children}
    </TheDashbaordLayout>
  );
};

export default DashbaordLayout;
