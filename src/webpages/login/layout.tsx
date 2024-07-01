import AuthLayout from "@/app/component/Layout/AuthLayout"


const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthLayout isAuthenticated={true}>
      {children}
    </AuthLayout>
  )
}

export default layout
