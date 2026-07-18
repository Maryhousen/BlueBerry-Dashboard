const UserDetailsSkeleton = () => (
  <div className="animate-pulse flex flex-col gap-5">
    <div className="h-24 bg-[#E8EFF8] rounded-2xl" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-20 bg-[#E8EFF8] rounded-xl" />
      ))}
    </div>
  </div>
);

export default UserDetailsSkeleton;