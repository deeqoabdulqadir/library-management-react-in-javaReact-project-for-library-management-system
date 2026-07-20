import { Navigate } from "react-router-dom";

export default function ProtectedRoute({children}) {

    const user = localStorage.getItem("user");

    if(!user){

        return <Navigate to="/" />

    }

    return children;
// Shaqadiisu waa inuu ilaaliyo pages-ka, si qof aan login samayn uusan u geli karin.
}