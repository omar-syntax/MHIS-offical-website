type SearchFormProps = {
  readonly id: string;
  readonly className?: string;
  readonly inputClassName?: string;
  readonly buttonClassName?: string;
  readonly defaultValue?: string;
};

export function SearchForm({
  id,
  className = "",
  inputClassName = "",
  buttonClassName = "",
  defaultValue = "",
}: SearchFormProps) {
  return (
    <form
      action="/search-results/"
      method="get"
      role="search"
      className={className}
    >
      <label htmlFor={id} className="sr-only">
        Search
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder="search for something..."
        defaultValue={defaultValue}
        autoComplete="off"
        className={inputClassName}
      />
      <button type="submit" className={buttonClassName}>
        Search
      </button>
    </form>
  );
}
