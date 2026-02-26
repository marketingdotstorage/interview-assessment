import { useUser } from "../hooks/useUser";

export default function UserCard() {
  const { data, isLoading, error } = useUser();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error loading users</p>;

  return (
    <div className="w-[400px] mx-auto text-center shadow-md rounded-md p-4 mt-10 bg-slate-100">
      <div className="flex justify-center mb-3">
        <img src={data?.results[0]?.picture.medium} style={{ borderRadius: "50%" }} alt="Profile" />
      </div>
      <div className="text-sm text-slate-500">{data?.results[0]?.email}</div>
      <div className="text-md">
        {data?.results[0]?.name.first} {data?.results[0]?.name.last}
      </div>
    </div>
  );
}
