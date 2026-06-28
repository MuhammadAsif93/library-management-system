import React, {useState} from "react"
import axios from 'axios'
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

function AdminLogin() {
    const [username, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate();

  const handleSubmit = async(e)=> {
        e.preventDefault();
        setLoading(true);
    try {
        const resp = await axios.post("http://127.0.0.1:8000/api/admin/login/",
            {username,password}
        );
        if(resp.data.success){
            toast.success(resp.data.messege || "Login success")
            localStorage.setItem("adminuser", resp.data.username);
            navigate("/admin/dashboard");
        }
        else 
        {
            toast.error(res.data.message || "Invalid Cradential")
        }  
     }
    catch (err){
        console.error(err);

        if (err.response?.data?.message) {
            toast.error(err.response.data.message);
        } else {
            toast.error("Something went wrong");
        }
        } 
        finally {
        setLoading(false);
                 }
  
     }
  return (
    <div className='py-5' style={{background:"linear-gradient(135deg,#f3f4ff,#fdfbff)", minHeight:"100vh"}}>
    
         <div className='container'> 
              <div className='row justify-content-center'>
                   <div className='col-md-5'>
                       <div className='mb-4 text-center'>
                           <h4 className='fw-semibold mb-1'>
                            <i className='fa-solid fa-shield-halved text-primary'></i>Admin Sign In</h4>
                             <p className='text-muted small'>
                                Use the admin account created via <code>createsuperuser</code>
                             </p>
                      </div>
                       <div className='card border-0 shadow-sm rounded-4'>
                             <div className='card-body p-4'> 
                                <form onSubmit={handleSubmit}>
                                    <div className='mb-3'>
                                        <label className='form-label small fw-medium' htmlFor="">Username</label>
                                        <div className='input-group'>
                                            <span className='input-group-text bg-transparent'>
                                                <i className='fa-regular fa-user'></i>
                                            </span>
                                            <input type="text" className='form-control' placeholder='Enter admin name' required
                                            value={username}
                                            onChange={(e)=>setUserName(e.target.value)}/>
                                        </div>
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label small fw-medium' htmlFor="">Password</label>
                                        <div className='input-group'>
                                            <span className='input-group-text bg-transparent'>
                                                <i className='fa-solid fa-key'></i>
                                            </span>
                                            <input type="password" className='form-control' placeholder='********' required
                                            value={password}
                                            onChange={(e)=>setPassword(e.target.value)}/>
                                        </div>
                                    </div>

                                    <button type="submit" className='btn btn-primary w-100' disabled = {loading}>
                                         
                                         {loading ? (
                                               <>
                                                   <span className="spinner-border spinner-border-sm me-2"></span> Signing in..
                                                   </>
                                         ) : (
                                               <>
                                                <i className="fa-solid fa-right-to-bracket"></i> Sign in
                                                   </>
                                         ) }
                                    </button>
                                </form>

                             </div>
                       </div>
                  </div>
              </div>
         </div>
    </div>
  )
}

export default AdminLogin