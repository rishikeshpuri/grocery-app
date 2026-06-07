const Loading = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-[420px] rounded-[32px] bg-slate-200/70" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="h-44 rounded-[28px] bg-slate-200/70" />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="rounded-[28px] bg-slate-200/70 p-4">
            <div className="h-40 rounded-3xl bg-slate-300/70 mb-4" />
            <div className="h-4 w-3/4 rounded-full bg-slate-300/70 mb-2" />
            <div className="h-4 w-1/2 rounded-full bg-slate-300/70" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loading;
