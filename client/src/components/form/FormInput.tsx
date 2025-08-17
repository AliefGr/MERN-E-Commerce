interface FormInputProps {
    label : string;
    name : string;
    type : string;
    defaultValue? : string;
}
const FormInput = ({label, name, type, defaultValue} : FormInputProps) => {
  return (
    <label  className="form-control flex flex-col ">
        <label className="label mb-2">
            <span>{label}</span>
        </label>
        <input type={type} name={name} defaultValue={defaultValue} className="input input-bordered w-full" />
    </label>
  )
}

export default FormInput