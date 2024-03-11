import AuthLayout from "@/app/component/Layout/AuthLayout";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <AuthLayout isAuthenticated={false}>{children}</AuthLayout>;
};

export default layout;
