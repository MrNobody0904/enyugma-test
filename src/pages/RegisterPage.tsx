import { PassesSection } from '../components/sections/PassesSection';
import { RegistrationWizard } from '../features/register/RegistrationWizard';

export default function RegisterPage() {
  return (
    <div>
      <PassesSection />
      <section className="bg-red py-14 px-4 sm:px-6 border-b-[3px] border-charcoal">
        <RegistrationWizard />
      </section>
    </div>
  );
}
