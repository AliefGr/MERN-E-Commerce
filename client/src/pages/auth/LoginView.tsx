import { toast } from "react-toastify";
import customAPI from "../../api";
import FormAuth from "../../components/FormAuth"
import { redirect } from "react-router-dom";
import { loginUser } from "../../features/userSlice";


export const action = (store) =>  async({request}) => {

  const formDataInput = await request.formData();
  const data = Object.fromEntries(formDataInput)
  try {
    const respon = await customAPI.post("/auth/login", data)
    store.dispatch(loginUser(respon))
    toast.success("Login Berhasil")
    return redirect("/")
    // console.log(respon)
    // return null
  }catch(error){
    const errorMessage = error?.response?.data?.message
    toast.error(errorMessage)
    console.log(errorMessage)
    return null
  }

  // console.log(data)
  // return null
}
const LoginView = () => {
  return (
    <main>
      <FormAuth/>
    </main>
  )
}

export default LoginView