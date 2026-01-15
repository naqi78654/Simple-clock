function Headers(){
    return(
        <div className="row py-5">
            <div className="col-12">
                <p className="text-center">Your Time is {new Date().toLocaleTimeString()}</p>
            </div>
        </div>
    )
}
export default Headers;