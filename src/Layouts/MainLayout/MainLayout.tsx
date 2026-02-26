import DogsTable from "@/features/dogs/components/DogsTable";
import UserCard from "@/features/user/components/UserCard";

function MainLayout() {
  return (
    <main className="w-full">
      <UserCard />
      <DogsTable />
    </main>
  );
}

export default MainLayout;
