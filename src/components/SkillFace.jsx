export function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export default function SkillFace({ skill: [name, path] }) {
  return (
    <>
      {path ? <Icon path={path} /> : <b>{name.slice(0, 2)}</b>}
      <span>{name}</span>
    </>
  );
}



