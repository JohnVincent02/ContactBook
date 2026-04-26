import axios from "axios";

const axiosInstance = axios.create({
    baseURL:`https://contactapp-xcju.onrender.com/`,
    timeout:5000

})

// response interceptor
axiosInstance.interceptors.response.use(
    (response )=>{
        console.log("response received");
        return response
        
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status==401){
                console.log("Unauthorized access");
                
            }
            else if(status==404){
                console.log("API not found");
                
            }
                        else if(status==500){
                console.log("Server Error");
                
            }
                        else if(error.request){
                console.log("Server not giving response");
                
            }
            else{
                console.log("Error:"+error.message);
                
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance