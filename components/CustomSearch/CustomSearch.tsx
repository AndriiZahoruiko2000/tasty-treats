import css from "./CustomSearch.module.css";

interface CustomSearchProps {
  onChange: (value: string) => void;
}

const CustomSearch = ({ onChange }: CustomSearchProps) => {
  return (
    <div className={css["customSearch"]}>
      <input
        type="text"
        name="search"
        onChange={(e) => {
          onChange(e.target.value);
        }}
      />
    </div>
  );
};

export default CustomSearch;
