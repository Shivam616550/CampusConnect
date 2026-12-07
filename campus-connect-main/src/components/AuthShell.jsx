export default function AuthShell({ title, children }) {
  return (
    <main className='wrap'>
      <div className='auth'>
        <aside><h1>{title}</h1><p>Hackathons, concerts and matches are waiting.</p></aside>
        {children}
      </div>
    </main>
  );
}
