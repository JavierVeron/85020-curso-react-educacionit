import BaseLayout from "./BaseLayout"

const Layout = ({children}) => {
    return (
        <BaseLayout className={"bg-secondary text-white"}>
            {children}
        </BaseLayout>
    )
}

export default Layout