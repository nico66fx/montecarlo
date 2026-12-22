import { useCallback, useRef, useState } from 'react';
import type { ParseResult } from '../types';
import { parseFile } from '../lib/parsers';
import { generateSample } from '../lib/sample';
import { Ico } from './Marco';

interface FileDropProps {
  onLoaded: (result: ParseResult) => void;
}

export function FileDrop({ onLoaded }: FileDropProps) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || !files.length) return;
      setLoading(true);
      setError(null);
      try {
        const result = await parseFile(files[0]);
        if (result.trades.length === 0) {
          setError(
            result.warnings[0] ??
              'No se encontraron operaciones en el archivo. Revisa que sea un reporte de MT4/MT5.',
          );
          setLoading(false);
          return;
        }
        onLoaded(result);
      } catch (e) {
        setError(`Error al leer el archivo: ${(e as Error).message}`);
      }
      setLoading(false);
    },
    [onLoaded],
  );

  return (
    <div>
      <div className="card-glass soltar">
        <button
          type="button"
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={`soltar__caja ${dragOver ? 'is-over' : ''}`}
        >
          <span className="icono">
            <Ico n="subir" />
          </span>
          <span className="soltar__t">{loading ? 'Procesando…' : 'Arrastra aquí tu backtest'}</span>
          <span className="soltar__s">o haz clic para elegirlo</span>
          <span className="soltar__s">MT4 (.htm) · MT5 (.html / .xml) · CSV · XLSX</span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept=".htm,.html,.xml,.csv,.tsv,.txt,.xlsx,.xls"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="soltar__pie">
          <button type="button" onClick={() => onLoaded(generateSample())} className="btn-secondary">
            Probar con datos de ejemplo
          </button>
          <p className="nota-candado">
            <Ico n="candado" /> Todo se procesa en tu navegador. El archivo no se sube a ningún sitio.
          </p>
        </div>
      </div>
      {error && <div className="fallo">{error}</div>}
    </div>
  );
}
