type Props = {
    label: string;
    inputId: string;
    min: number;
    inputOnChange: (value: number) => void;
};

export default function Vel(props: Props) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={props.inputId}className="text-left text-sm font-medium text-gray-300">{props.label}</label>
            <input type="number" id={props.inputId} name={props.inputId} min={props.min} placeholder="Km: 0" onChange={(event) => props.inputOnChange(event.target.valueAsNumber)} className="w-full rounded-xl border border-gray-600 bg-gray-800 px-4 py-3 text-center text-2xl font-semibold  text-white  placeholder:text-gray-500 outline-none transition-all duration-200  focus:border-cyan-400 focus:ring-2  focus:ring-cyan-400/40" />
        </div>
    );
}