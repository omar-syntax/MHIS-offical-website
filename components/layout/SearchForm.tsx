type SearchFormProps = {
  readonly id: string;
  readonly className?: string;
  readonly inputClassName?: string;
  readonly buttonClassName?: string;
};

export function SearchForm({
  id,
  className = "",
  inputClassName = "",
  buttonClassName = "",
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
        autoComplete="off"
        className={inputClassName}
      />
      <button type="submit" className={buttonClassName}>
        Search
      </button>
    </form>
  );
}
