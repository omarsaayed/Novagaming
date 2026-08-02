export default function GameCardSkeleton() {
  return (
    <div 
      data-theme="night" 
      className="bg-base-100 rounded-xl overflow-hidden border border-base-300 flex flex-col h-full animate-pulse pointer-events-none select-none"
    >
      <div className="w-full aspect-video bg-base-300"></div>

      <div className="p-4 flex flex-col grow gap-2">
        
        <div className="flex items-center gap-2">
          <div className="h-4 w-12 bg-base-300 rounded"></div>
          <div className="h-4 w-8 bg-base-300 rounded"></div>
        </div>

        <div className="flex flex-col gap-1.5 justify-center min-h-10">
          <div className="h-3 bg-base-300 rounded w-11/12"></div>
          <div className="h-3 bg-base-300 rounded w-2/3"></div>
        </div>

        <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-base-300">
          <div className="h-5 w-12 bg-base-300 rounded"></div>
          <div className="h-8 w-14 bg-base-300 rounded-lg"></div>
        </div>
        
      </div>
    </div>
  );
}