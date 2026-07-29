import cursosJSON from "../Clase4/cursos.json"

const withPosts = (BaseComponent) => {
    return (props) => {
        return (
            <BaseComponent posts={cursosJSON} {...props} />
        )
    }
}

const PostLists = (props) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <ul className="list-group list-group-flush">
                        {
                            props.posts.map(item => (
                                <li key={item.id} className="list-group-item">{item.id} - {item.nombre} ${item.precio}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default withPosts(PostLists);