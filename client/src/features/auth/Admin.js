import {useSelector} from "react-redux"
import {jwtDecode} from "jwt-decode"

const Admin=()=>{
    const token=useSelector((state)=>state.auth.token)
    const obj=token ? jwtDecode(token) : null
    
    return [obj]

}

export default  Admin;
