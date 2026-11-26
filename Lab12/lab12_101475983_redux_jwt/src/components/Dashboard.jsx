import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, logout, tamperToken } from '../features/auth/authSlice.js';

// Decoding only reads the token. Only the server can verify it.
function decode(part) {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(base64));
}

export default function Dashboard() {
  const { token, profile, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [header, payload, signature] = token.split('.');

  return (
    <>
      <p className="token">
        <span className="header">{header}</span>.<span className="payload">{payload}</span>.
        <span className="signature">{signature}</span>
      </p>
      <div className="columns">
        <div>
          <h3>Header</h3>
          <pre>{JSON.stringify(decode(header), null, 2)}</pre>
        </div>
        <div>
          <h3>Payload</h3>
          <pre>{JSON.stringify(decode(payload), null, 2)}</pre>
        </div>
      </div>
      <div className="row">
        <button onClick={() => dispatch(fetchProfile())}>Call protected route</button>
        <button className="secondary" onClick={() => dispatch(tamperToken())}>Tamper with token</button>
        <button className="secondary" onClick={() => dispatch(logout())}>Log out</button>
      </div>
      {profile && <p className="success">{profile.message} (role: {profile.role})</p>}
      {error && <p className="error">{error}</p>}
    </>
  );
}
