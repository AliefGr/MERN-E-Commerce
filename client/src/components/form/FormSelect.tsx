interface FormSelectProps {
    label : string;
    name : string;
    list : string[];
    defaultValue? : string; 
}
const FormSelect = ({label, name, list, defaultValue} : FormSelectProps) => {
  return (
    <div className="form-control flex flex-col ">
        <label className="label mb-2">
            <span className="capitalize label-text">{label}</span>
        </label>
        <select className="select select-bordered w-full" name={name}
        defaultValue={defaultValue} >
            {list.map((item) => {
                return (
                    <option key={item} value={item}>
                        {item}
                    </option>
                )
            })}
        </select>
    </div>
  )
}

export default FormSelect