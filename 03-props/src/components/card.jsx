

const Card = (props) => {
    console.log(props)
    return (


        <div>
            <div className="card">
                <img src={props.img} alt="" />
                <h1>{props.user}</h1>
                <h3>{props.age}</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt, nam!</p>
                <button>View More</button>
            </div>


        </div>
    )
}

export default Card
