interface SearchFormProps {
  onSearch: (topic: string) => Promise<void>;
}

import { myKey } from "../../types/articles";

export default function SearchForm({ onSearch }: SearchFormProps) {
  const handleSubmit = (formData: FormData) => {
    const topic = formData.get("topic") as string;
    onSearch(topic);

    console.log(myKey);
  };
  return (
    <form className="" action={handleSubmit}>
      <input className="" type="text" name="topic" />
      <button type="submit">Search</button>
    </form>
  );
}
