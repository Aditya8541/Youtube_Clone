import Button from "./Button";
const ButtonContainer = () => {
    const  array = ["All" , "Music" , "Arijit Singh" , "Nikhil" ,  " Aditya" , "T-Series" , "Bhojpuri" , "Pawan Singh" , "Mixes" , "News" , "Albums" , "Gaming" , "Cricket" ];
    return ( 
        <div className="flex gap-3 overflow-x-auto scrollbar-hide whitespace-nowrap p-2">
            {
                array.map((val , index) => {
                    return <Button key={index} data={val}/>
                }) 
            }
        </div>
    )
}

export default ButtonContainer;