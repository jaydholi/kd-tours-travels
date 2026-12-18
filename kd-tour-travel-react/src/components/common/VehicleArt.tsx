import type { VehicleKind } from '../../data/site';

// Original line art: generic body types, deliberately not any specific make or model.
const bodies: Record<string, { body: string; glass: string; wheels: [number, number] }> = {
  sedan: { body: 'M18 92V76q2-9 16-12l42-7 34-24q7-5 18-5h50q11 0 19 7l26 23 40 7q14 3 15 15v12q0 5-7 5H25q-7 0-7-5Z', glass: 'M90 57l27-19q5-3 11-3h22v22ZM158 35h19q8 0 13 5l19 17h-51Z', wheels: [72, 228] },
  innova: { body: 'M22 93V65q2-9 15-12l38-6 27-24q5-5 14-5h116q10 0 14 7l18 29q14 4 15 14v25q0 5-7 5H29q-7 0-7-5Z', glass: 'M88 48l22-20q4-3 9-3h38v23ZM165 25h38v23h-38ZM211 25h19q6 0 9 5l11 18h-39Z', wheels: [76, 224] },
  ertiga: { body: 'M22 93V65q2-9 15-12l38-6 27-24q5-5 14-5h116q10 0 14 7l18 29q14 4 15 14v25q0 5-7 5H29q-7 0-7-5Z', glass: 'M88 48l22-20q4-3 9-3h38v23ZM165 25h38v23h-38ZM211 25h19q6 0 9 5l11 18h-39Z', wheels: [76, 224] },\n  suv: { body: 'M22 93V65q2-9 15-12l38-6 27-24q5-5 14-5h116q10 0 14 7l18 29q14 4 15 14v25q0 5-7 5H29q-7 0-7-5Z', glass: 'M88 48l22-20q4-3 9-3h38v23ZM165 25h38v23h-38ZM211 25h19q6 0 9 5l11 18h-39Z', wheels: [76, 224] },
  traveller: { body: 'M20 96V68q1-10 10-16l30-32q5-6 16-6h188q16 0 16 16v66q0 5-7 5H27q-7 0-7-5Z', glass: 'M46 50l22-25q3-3 9-3h19v28ZM104 22h50v28h-50ZM162 22h50v28h-50ZM220 22h48q4 0 4 5v23h-52Z', wheels: [72, 232] },
  urbania: { body: 'M16 96V74q2-9 14-14l24-9 34-33q6-6 18-6h164q14 0 14 14v70q0 5-7 5H23q-7 0-7-5Z', glass: 'M66 52l29-28q5-4 12-4h13v32ZM128 20h140q6 0 6 6v26H128Z', wheels: [70, 230] },
  bus: { body: 'M18 97V24q0-14 15-14h232q16 0 17 15v72q0 5-7 5H25q-7 0-7-5Z', glass: 'M28 22h30v36H28ZM68 22h38v28H68ZM114 22h38v28h-38ZM160 22h38v28h-38ZM206 22h38v28h-38ZM252 22h20v28h-20Z', wheels: [70, 228] },
};

function Vehicle({ kind }: { kind: string }) {
  const v = bodies[kind];
  return (
    <>
      <path className="art-body" d={v.body} />
      <path className="art-glass" d={v.glass} />
      <path className="art-accent" d="M30 80h240" />
      {v.wheels.map((x) => (
        <g key={x}>
          <circle className="art-tyre" cx={x} cy="98" r="20" />
          <circle className="art-rim" cx={x} cy="98" r="9" />
        </g>
      ))}
    </>
  );
}

export default function VehicleArt({ kind, label }: { kind: VehicleKind; label: string }) {
  return (
    <svg className="vehicle-art" viewBox="0 0 300 130" role="img" aria-label={`${label} illustration`}>
      <path className="art-ground" d="M6 119h288" />
      {kind === 'taxi' ? (
        <>
          <Vehicle kind="sedan" />
          <path className="art-sign" d="M135 28v-12h30v12Z" />
        </>
      ) : kind === 'group' ? (
        <>
          <g transform="translate(92 4) scale(.7)" opacity=".55"><Vehicle kind="bus" /></g>
          <g transform="translate(0 36) scale(.7)"><Vehicle kind="traveller" /></g>
        </>
      ) : kind === 'tent' ? (
        <>
          <circle className="art-sun" cx="230" cy="40" r="20" />
          <path className="art-body" d="M40 119l58-78 58 78ZM132 119l44-56 44 56Z" />
          <path className="art-glass" d="M98 70l-20 49h40ZM176 86l-15 33h30Z" />
          <path className="art-accent" d="M98 41V22l20 6-20 7" />
        </>
      ) : kind === 'desert' ? (
        <>
          <circle className="art-sun" cx="205" cy="70" r="32" />
          <path className="art-body" d="M6 119q70-50 140-18 70-42 148 18Z" />
          <path className="art-accent" d="M22 119q60-24 120-6M160 111q50-18 100 2" />
        </>
      ) : (
        <Vehicle kind={kind} />
      )}
    </svg>
  );
}
