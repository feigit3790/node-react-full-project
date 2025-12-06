import { useEffect } from 'react';
import { useGetAuthQuery } from "./authApiSlice"
const AuthList = () => {
    const { data: bag = [], isError, isLoading, refetch } = useGetAuthQuery();
    useEffect(() => {
        console.log(auth)
    }, [])
    if (isLoading) return <p>loading....</p>
    if (isError) return <p>error</p>

    return (
        <div className="auth-list">
            <h2>bag List - {auth.length}</h2>
            {auth.map((a) => (
                <div key={a.id} className="auth-card">
                    <div>
                        <h3 >{a.id}</h3>
                        <p >{a.name}</p>
                    </div>
                </div>
            ))}
            <button onClick={refetch}>refresh</button>
        </div>
    );
};
export default AuthList;
