const Button = (props) =>  {
    return (
        <div className="px-3 py-1 bg-gray-100 rounded-lg cursor-pointer">
            <p className="font-semibold">{props.data}</p>
        </div>
    )
}

export default Button;