import { useController, type UseControllerProps } from "react-hook-form"

interface InputProps extends UseControllerProps<any> {
    label: string;
}

const Input = (props: InputProps) => {
    const {field, fieldState} = useController(props)
  return (
    <div className="w-full flex flex-col gap-0.5">
        <label htmlFor={field.name} className="text-md font-semibold text-gray-500">{props.label}</label>
        <input {...field} className="w-full p-2 border border-gray-300 rounded-md placeholder:text-gray-300" />
        {fieldState.error && <p className="text-red-500 text-sm">{fieldState.error.message}</p>}
    </div>
  )
}

export default Input