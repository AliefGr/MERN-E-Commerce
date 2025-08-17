import { Form, Link } from "react-router-dom"
import FormInput from "./form/FormInput"

interface RegisterProps {
    isRegister? : boolean;
}

const FormAuth = ({isRegister = false} : RegisterProps) => {
  return (
    <div className='h-screen grid place-items-center'>
        <Form method="post" className="card w-96 p-8 bg-base-300 shadow-2xl flex flex-col gap-y-4">
            <h4 className="text-3xl font-bold text-center">{isRegister ? "Register" : "Login" }</h4>
           {isRegister ?
                <FormInput type="text" name="name" label="Name" /> : null
           }
            <FormInput type="email" name="email" label="email" />
            <FormInput type="password" name="password" label="password" />
            <div className="mt-4 ">
                <button className="btm btn-primary bg-primary w-full py-3 rounded-md cursor-pointer" type="submit">{isRegister ? "Register" : "Login"}</button>
            </div>
            {isRegister ? 
                <div className="flex items-center justify-center gap-2">
                    <p className="text-center">Sudah ada akun?</p>
                    <Link to="/login" className="link link-hover link-accent capitalize">Login</Link>
                </div>
            : 
              <div className="flex items-center justify-center gap-2">
                    <p className="text-center">Belum ada akun?</p>
                    <Link to="/register" className="link link-hover link-accent capitalize">Resgister</Link>
                </div>
            }
        </Form>
    </div>
  )
}

export default FormAuth