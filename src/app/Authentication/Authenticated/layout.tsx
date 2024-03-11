import AuthLayout from "@/presentation/Layout/AuthLayout"


const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <AuthLayout isAuthenticated={true}>
        {children}
    </AuthLayout>
  )
}

export default layout
