import Select, { components } from "react-select";

export type SelectOption={
    value:string;
    label:string;
}

const defaultOptions = [
  { value: "options 1", label: "options 1" },
  { value: "options 2", label: "options 2" },
  { value: "options 3", label: "options 3" },
];
const CapellaSelect = ({onSelect,options=defaultOptions,defaultValue={value:"",label:""}}:{onSelect:(selectedValue:string)=>void,options?:SelectOption[],defaultValue?:SelectOption}) => {
  const onChange = (selectedOption: any) => {
    onSelect(selectedOption?.value || "")
  };
  return (
    <div className=" w-full">
      <Select
        options={options}
        onChange={onChange}
        defaultValue={{value:"",label:""}}
        
        styles={{
          control: (base, props) => ({
            ...base,
            background: "#252930",
            color: "white",
            width:"100%",
            height:"48px",
            display:"flex",
            borderColor:"white",
            borderRadius:"8px"
          }),
          option:(base, props)=> ({
            ...base,
             backgroundColor:"#1D2127",
             color:"white",
             
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: "#1D2127",
            color: "white",
            border:"2px",
            borderColor:"white"
          }),
          placeholder: (provided) => ({
            ...provided,
            color: "white",
          }),
          singleValue:(base, props)=> ({
              ...base,
              color:"white"
          }),
          indicatorSeparator:(base, props)=> ({
              ...base,
            visibility:"hidden"
          }),
        }}
      />
    </div>
  );
};

export default CapellaSelect;
