/**
 * "Cartão de esquema": substitui o screenshot dos projectos por uma janela
 * de editor em monospace — um detalhe de quem trabalha entre dados e sistema.
 * Conteúdo meramente ilustrativo.
 */
export default function SchemaWindow({
  file,
  lines,
}: {
  file: string;
  lines: string[];
}) {
  return (
    <div className="schema" aria-hidden="true">
      <div className="schema__bar">
        <span className="schema__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="schema__file">{file}</span>
      </div>
      <div className="schema__body">
        {lines.map((line, index) => (
          <div className="schema__line" key={index}>
            <span className="schema__num">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={index === 0 ? "schema__code schema__code--key" : "schema__code"}>
              {line}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
