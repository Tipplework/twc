/** A headline that starts each sentence on its own line. */
export const Sentences = ({ children }: { children: string }) => <>{children.split(/(?<=\.) /).map((line) => <span className="sentence" key={line}>{line} </span>)}</>;
