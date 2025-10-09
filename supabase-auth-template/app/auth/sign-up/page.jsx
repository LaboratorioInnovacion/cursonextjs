import { SignUpForm } from "../../../components/SignUpForm";

export default function SignUpPage() {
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
        <SignUpForm />
      </div>
    </div>
  );
}