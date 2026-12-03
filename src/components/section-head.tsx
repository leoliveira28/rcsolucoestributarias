type SectionHeadProps = {
  /** Algarismo de seção, ex.: "01" */
  index: string;
  title: string;
  lead?: string;
  id: string;
};

/** Cabeçalho de seção: algarismo vazado à esquerda, título e lead à direita. */
export function SectionHead({ index, title, lead, id }: SectionHeadProps) {
  return (
    <div className="section-head rv">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <div>
        <h2 id={id}>{title}</h2>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  );
}
