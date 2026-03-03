import React, { useState } from 'react';
import { Card, Button } from '../../components/UI';
import { Upload, FileText, CheckCircle, AlertCircle, Trash2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function SeatingUploadPage() {
  const [files, setFiles] = useState<{ name: string; size: string; status: 'ready' | 'uploading' | 'done' }[]>([]);

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const newFiles = Array.from(e.dataTransfer.files).map((f: File) => ({
      name: f.name,
      size: (f.size / 1024).toFixed(1) + ' KB',
      status: 'ready' as const
    }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Data Management</h1>
        <p className="text-stone-500">Upload student records and room configurations for seating generation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="p-8 border-2 border-dashed border-stone-200 bg-stone-50/30">
            <div 
              onDragOver={e => e.preventDefault()}
              onDrop={handleFileDrop}
              className="flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-stone-100 flex items-center justify-center text-stone-400">
                <Upload size={32} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-stone-900">Drop files here</h3>
                <p className="text-sm text-stone-500 max-w-xs">
                  Upload .csv or .xlsx files containing student data or room layouts.
                </p>
              </div>
              <Button variant="outline">Browse Files</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Upload Queue</h3>
            {files.length === 0 ? (
              <div className="text-center py-8 text-stone-400">
                <p className="text-sm">No files in queue</p>
              </div>
            ) : (
              <div className="space-y-3">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg border border-stone-200 text-stone-400">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-stone-900">{file.name}</p>
                        <p className="text-xs text-stone-400">{file.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {file.status === 'done' ? (
                        <CheckCircle size={18} className="text-emerald-500" />
                      ) : (
                        <button 
                          onClick={() => removeFile(i)}
                          className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                <div className="pt-4">
                  <Button className="w-full">Process All Files</Button>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Data Validation Status</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <CheckCircle className="text-emerald-500 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-semibold text-emerald-900">Student Database</p>
                  <p className="text-xs text-emerald-700">2,450 records verified and ready.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
                <AlertCircle className="text-amber-500 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-semibold text-amber-900">Room Configurations</p>
                  <p className="text-xs text-amber-700">3 rooms need layout updates.</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-stone-900 mb-4">Templates</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start gap-3 text-stone-600">
                <FileText size={18} />
                Student Data Template (.csv)
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-stone-600">
                <FileText size={18} />
                Room Layout Template (.xlsx)
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
