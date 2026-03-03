import { cn } from '../utils/cn';

interface Allocation {
  row: number;
  col: number;
  studentId: string;
  name: string;
  dept: string;
}

interface SeatingGridProps {
  rows: number;
  cols: number;
  allocations: Allocation[];
  highlightStudentId?: string;
}

export function SeatingGrid({ rows, cols, allocations, highlightStudentId }: SeatingGridProps) {
  const getDeptColor = (dept: string) => {
<<<<<<< HEAD
    switch (dept.toUpperCase()) {
      case 'CSE': case 'CS': return 'bg-stone-900';
      case 'ECE': case 'EC': return 'bg-emerald-600';
      case 'MECH': case 'ME': return 'bg-amber-500';
      case 'CIVIL': return 'bg-blue-500';
=======
    switch (dept) {
      case 'CS': return 'bg-blue-500';
      case 'EC': return 'bg-amber-500';
      case 'ME': return 'bg-emerald-500';
>>>>>>> dbfb425b6992bedd9fd3a23cc0b7d3164c3105ef
      default: return 'bg-stone-400';
    }
  };

  const grid = Array.from({ length: rows }, (_, r) => 
    Array.from({ length: cols }, (_, c) => {
      const allocation = allocations.find(a => a.row === r && a.col === c);
      return allocation;
    })
  );

  return (
    <div className="w-full overflow-auto p-4 bg-stone-50 rounded-2xl border border-stone-200">
      <div 
        className="grid gap-2 mx-auto" 
        style={{ 
          gridTemplateColumns: `repeat(${cols}, minmax(40px, 1fr))`,
          width: 'fit-content'
        }}
      >
        {grid.map((row, r) => (
          row.map((cell, c) => (
            <div 
              key={`${r}-${c}`}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all relative group",
                cell 
                  ? cn(getDeptColor(cell.dept), "text-white shadow-sm cursor-pointer hover:scale-110 z-10") 
                  : "bg-white border border-stone-200 text-stone-300"
              )}
              title={cell ? `${cell.name} (${cell.studentId}) - ${cell.dept}` : `Row ${r+1}, Col ${c+1}`}
            >
              {cell ? cell.studentId.slice(-3) : ''}
              
              {cell && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-32 bg-stone-900 text-white p-2 rounded-lg text-xs shadow-xl pointer-events-none">
                  <p className="font-bold">{cell.name}</p>
                  <p className="opacity-70">{cell.studentId}</p>
                  <p className="opacity-70">{cell.dept}</p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-stone-900" />
                </div>
              )}
            </div>
          ))
        ))}
      </div>
    </div>
  );
}
