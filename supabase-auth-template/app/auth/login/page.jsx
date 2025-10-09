import { LoginForm } from "../../../components/LoginForm";

export default function LoginPage() {
  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div style={{ width: '100%', maxWidth: '24rem' }}>
        <LoginForm />
      </div>
    </div>
  );
}