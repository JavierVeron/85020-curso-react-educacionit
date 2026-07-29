const BaseLayout = ({className, children}) => {
    return (
        <div className={`container my-5 py-5 ${className}`}>
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Layout</h1>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default BaseLayout