import AuthLayout from "@/presentation/Layout/AuthLayout"


const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <AuthLayout isAuthenticated={false}>
        {children}
    </AuthLayout>
  )
}

export default layout
