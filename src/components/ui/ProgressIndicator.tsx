export function ProgressIndicator({ opened, total }: { opened: number; total: number }) {
    const percent = total ? Math.round((opened / total) * 100) : 0;
    return <div className="progress-block" aria-label={`${opened} de ${total} detalles descubiertos`}><div className="progress-copy"><span>DETALLES DESCUBIERTOS</span><strong>{String(opened).padStart(2, '0')} <i>/</i> {String(total).padStart(2, '0')}</strong></div><div className="progress-track" aria-hidden="true"><span style={{ width: `${percent}%` }} /></div></div>;
}
