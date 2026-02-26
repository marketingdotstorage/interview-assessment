import { useDogs } from "../hooks/useDogs";

export default function DogsTable() {
  const { data, isLoading, error } = useDogs();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error loading breeds</p>;

  const breeds = data?.slice(0, 5) ?? [];

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white shadow-md rounded-md">
      <h2 className="text-xl font-semibold mb-4 text-center">Dog Breeds</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-100 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Life</th>
            <th className="p-2 border">Male Weight</th>
            <th className="p-2 border">Female Weight</th>
            <th className="p-2 border">Hypoallergenic</th>
          </tr>
        </thead>
        <tbody>
          {breeds.map((breed) => (
            <tr key={breed.id}>
              <td className="p-2 border font-medium">{breed.attributes.name}</td>
              <td className="p-2 border">
                {breed.attributes.life.min} - {breed.attributes.life.max}
              </td>
              <td className="p-2 border">
                {breed.attributes.male_weight.min} - {breed.attributes.male_weight.max}
              </td>
              <td className="p-2 border">
                {breed.attributes.female_weight.min} - {breed.attributes.female_weight.max}
              </td>
              <td className="p-2 border">{breed.attributes.hypoallergenic ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
