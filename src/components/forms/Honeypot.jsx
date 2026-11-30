// Hidden field. Real users never fill it; bots usually do and are dropped by the server.
export default function Honeypot({ register }) {
  return (
    <div style={{ display: 'none', opacity: 0, position: 'absolute', left: '-9999px' }} aria-hidden="true">
      <input type="text" tabIndex={-1} autoComplete="new-password" {...register('_gotcha_hp')} />
    </div>
  );
}
