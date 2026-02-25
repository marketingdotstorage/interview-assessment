import { useGetBreeds } from "@/queries/Dogs";

export default function Dogs() {
  const { data, isLoading, error } = useGetBreeds();

  const breeds = data?.slice(0, 5);

  if (isLoading) {
    return <p className="text-center mt-10 text-slate-500">Loading breeds...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">Error loading breeds</p>;
  }

  if (!breeds?.length) return null;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 bg-white shadow-lg rounded-md">
      <h2 className="text-xl font-semibold mb-4 text-center">Dog Breeds</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-100 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Life (years)</th>
            <th className="p-2 border">Male Weight (kg)</th>
            <th className="p-2 border">Female Weight (kg)</th>
            <th className="p-2 border">Hypoallergenic</th>
          </tr>
        </thead>
        <tbody>
          {breeds.map((breed) => (
            <tr key={breed.id} className="hover:bg-slate-50">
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
