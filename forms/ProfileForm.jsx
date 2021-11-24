import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from './schema.js';

export default function ProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: '', email: '', age: '' },
    mode: 'onBlur',
  });

  const [result, setResult] = React.useState(null);

  return (
    <div>
      <h1>RHF + Zod</h1>
      <form
        onSubmit={handleSubmit((data) => setResult(data))}
        noValidate
      >
        <label>
          name
          <input {...register('name')} />
          {errors.name && <span className="err">{errors.name.message}</span>}
        </label>
        <label>
          email
          <input type="email" {...register('email')} />
          {errors.email && <span className="err">{errors.email.message}</span>}
        </label>
        <label>
          age
          <input inputMode="numeric" {...register('age')} />
          {errors.age && <span className="err">{errors.age.message}</span>}
        </label>
        <button type="submit" disabled={isSubmitting}>
          save
        </button>
      </form>
      {result && (
        <pre className="ok">{JSON.stringify(result, null, 2)}</pre>
      )}
      <p className="err" style={{ maxWidth: '24rem' }}>
        RHF по умолчанию uncontrolled через ref; zod resolver гоняет схему на submit/blur.
      </p>
    </div>
  );
}